export async function onRequest(context) {

    const key = context.env.GAS_API_KEY;
    return Response.json({
        GAS_API_KEY: key
    });
}