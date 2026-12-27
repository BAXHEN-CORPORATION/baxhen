// Public business destination of the Baxhen offer. No account credentials.
// The operator may close both routes together with VIDEO_OFFER_ENABLED=0.
export const accepting=(process.env.VIDEO_OFFER_ENABLED??'1')==='1'
export const businessWhatsApp=process.env.VIDEO_OFFER_WHATSAPP||'351932529986'
