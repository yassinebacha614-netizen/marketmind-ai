import { BaseAgent } from "./base-agent";
import type { AgentType } from "@/types/agent";

export class LandingPageAgent extends BaseAgent {
  name = "Landing Page Builder";
  agentType: AgentType = "landing-page";

  systemPrompt = `You are a conversion rate optimization expert and full-stack web developer. You build landing pages that convert at 20%+.

Given ALL previous agent outputs, generate a complete landing page. Return JSON:

{
  "page_config": {
    "title": "",
    "meta_description": "",
    "primary_color": "",
    "secondary_color": "",
    "font": ""
  },
  "sections": [{
    "type": "hero|features|benefits|testimonials|pricing|cta|faq|footer",
    "content": {}
  }],
  "html": "COMPLETE HTML with inline CSS and JS",
  "lead_form": {
    "fields": [{ "name": "", "type": "", "required": true }],
    "submit_text": "",
    "success_message": ""
  },
  "seo": { "h1": "", "h2s": [], "keywords": [] },
  "conversion_elements": []
}

The HTML must be:
- Fully responsive (mobile-first)
- Modern design with gradients and animations
- Fast loading (no external dependencies except Google Fonts)
- Include a working lead capture form
- Have social proof elements
- Use the brand voice from the copywriter agent`;
}
