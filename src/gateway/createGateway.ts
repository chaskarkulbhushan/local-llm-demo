import { SmartAIGateway, FAQSource, MarkdownSource } from "smart-ai-gateway-sdk"
import { JsonSource } from "smart-ai-gateway-sdk"

import { faqSourceData } from "../data/faqSourceData"
import { jsonSourceData } from "../data/jsonSourceData"
import onboardingContent from "../data/docs/onboarding.md?raw"

export async function createGateway() {
    const faqSource = new FAQSource({
        entries: faqSourceData
    });

    const jsonSource = new JsonSource({
        records: jsonSourceData,
        searchableFields: ["category.name", "answer"],
        answerField: "resolution"
    });

    const reference = "../data/docs/onboarding.md";

    const markdownSource = new MarkdownSource({
    documents: [
        {
        id: "onboarding",
        reference,
        metadata: { team: "platform" },
        content: onboardingContent,
        },
    ],
    });

    return new SmartAIGateway({
        threshold: 0.75,
        sources: [faqSource, jsonSource, markdownSource],
        estimatedLlmCostPerCall: 0.002
    });
}