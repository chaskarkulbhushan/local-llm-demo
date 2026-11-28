import { SmartAIGateway, FAQSource } from "smart-ai-gateway-sdk"

import { faqSourceData } from "../data/faqSourceData"
import { jsonSourceData } from "../data/jsonSourceData"

export function createGateway() {
    const faqSource = new FAQSource({
        entries: faqSourceData
    });

    return new SmartAIGateway({
        threshold: 0.75,
        sources: [faqSource, jsonSourceData],
        estimatedLlmCostPerCall: 0.002
    });
}