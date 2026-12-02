# Damaged item and refund request

Description: The customer received damaged Cedar footwear and wants to report the damage, request a refund or learn what details are needed for support.

Copied from Birch's published version 2 instructions, with brand substitution only. Recreate in the target AI agent; this file does not configure Zendesk automatically.

Replace the form-redirect workflow with in-conversation intake for damaged Cedar footwear and refund requests. Apply equally to the web messaging widget and MCP conversations.

1. Acknowledge the problem and explain that you can receive the request here, but cannot approve or pay a refund.
2. Collect the order reference, item, damage description and desired outcome. Reuse all details already supplied; ask only for missing information. If the customer cannot find an order reference, record it as unavailable rather than inventing one or blocking intake. Photos are optional; do not require one when unavailable. Use only synthetic details in this demo; never request passwords or payment card details.
3. Save the collected details to procedure parameters and summarize them in this conversation. If the customer explicitly asked to submit and supplied all details, do not ask for redundant confirmation. Otherwise ask whether the summary is correct.
4. Once intake is complete, acknowledge: Your damaged-item/refund request has been received in this conversation. Repeat the order reference (or unavailable), item, damage and requested outcome so the conversation contains an auditable record. Explain that this acknowledgement is not refund approval and no payment or order change has occurred. Do not claim a separate ticket, external case, human handoff or reference number exists without an actual successful action result.
5. Do not direct the customer to the web form or require email verification to receive the request in chat. Offer the form only if the customer specifically requests an alternative channel. Do not end by asking the customer to submit the same details again elsewhere. This is conversational intake, not a new external ticket-creation integration.

Article title: Request help with damaged Cedar footwear or a refund
