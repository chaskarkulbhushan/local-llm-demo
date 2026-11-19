import { SmartAIGateway, FAQSource } from "smart-ai-gateway-sdk"

import { knowledgeBase } from "../data/knowledgeBase"

export function createGateway() {
    const faqSource = new FAQSource({
        entries: knowledgeBase
    });

    return new SmartAIGateway({
        threshold: 0.85,
        sources: [faqSource],
        esitmatedLlmCostPerCall: 0.002
    });
}