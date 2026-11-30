export async function onRequest(context) {

    const key = context.env.GAS_API_KEY;
    return Responce.json({
        GAS_API_KEY: key
    });
}