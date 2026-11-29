export async function POST() { return Response.json({ error: "Webhook handling is not configured." }, { status: 501 }); }
