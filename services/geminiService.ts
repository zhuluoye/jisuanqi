
import { GoogleGenAI } from "@google/genai";
import { CostBreakdown, QuoteRequest, Inventory } from '../types';

export const generateSalesCopy = async (
  quote: QuoteRequest,
  breakdown: CostBreakdown,
  inventory: Inventory
): Promise<string> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey });

  // Enrich IDs with names
  const car = inventory.cars.find(c => c.id === quote.selectedCarId);
  const carName = car ? `${car.name}` : '自驾/未选';
  
  // Format Hotel String
  const hotelDetails = quote.hotelItems.map(item => {
    return `${item.name} (${item.quantity}间/晚)`;
  }).join(' + ');

  const ticketNames = quote.selectedTickets.map(tid => {
    return inventory.tickets.find(t => t.id === tid)?.name;
  }).filter(Boolean).join(', ');

  const prompt = `
    你是一名来自“青秋旅行社”的专业金牌旅游顾问。请根据以下的旅游报价单，生成一段极具吸引力的营销话术（中文）。
    
    **公司设定：**
    - 公司名称：青秋旅行社
    - 品牌调性：专业、高端、纯玩无套路、东北在地专家。
    - 要求：在文案的开头问候或结尾签名处，自然地体现“青秋旅行社”的品牌名。

    **报价详情：**
    - 人数：${quote.adults} 成人, ${quote.children} 儿童
    - 游玩天数：${quote.days} 天
    - 交通安排：${carName} (全程包车)
    - 住宿安排：${hotelDetails || '未定'}
    - 包含景点门票：${ticketNames || '无'}
    - 杂费与保险：¥${quote.otherExpenses}
    
    **价格信息：**
    - 总价：¥${breakdown.totalPriceWithMargin}
    - 人均：¥${breakdown.pricePerPerson} (含服务费)

    请生成一段适合发送给客户的微信或邮件文本。话术要求：专业、热情、突出性价比，包含行程亮点，并引导客户下单。
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "无法生成文案，请稍后再试。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "生成文案时发生错误，请检查网络或API Key。";
  }
};