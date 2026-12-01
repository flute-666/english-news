// export async function onRequest(context) {

//    const key = context.env.GAS_API_KEY;
//    return Response.json({
//        GAS_API_KEY: key
//    });
// }

export async function onRequest(context) {
    return Response.json({
        test: "FUNCTION_EXECUTED",
        hasEnv: !!context.env,
        hasKey: !!context.env.GAS_API_URL,
        GAS_API_URL: context.env.GAS_API_URL,
        path: new URL(context.request.url).pathname
    });
}