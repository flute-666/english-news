// export async function onRequest(context) {

//    const key = context.env.GAS_API_KEY;
//    return Response.json({
//        GAS_API_KEY: key
//    });
// }

export async function onRequest(context) {
    const url = new URL(context.request.url);
    const GAS_API_URL = context.env.GAS_API_URL;

    const func = url.searchParams.get("func");
    
    if (func === "get_article_text") {
        const newsId = url.searchParams.get("newsId");
        const response = await fetch(GAS_API_URL + "?func=get_article_text&newsId=" + newsId);
        const data = await response.json();
        return Response.json(data);
    } else if (func === "get_meaning") {
        const word = url.searchParams.get("word");
        const response = await fetch(GAS_API_URL + "?func=get_meaning&word=" + encodeURIComponent(word));
        const data = await response.json();
        return Response.json(data);
    } else if (func === "get_readable_news") {
        const response = await fetch(GAS_API_URL + "?func=get_readable_news");
        const data = await response.json();
        return Response.json(data);
    }

    return Response.json({
        test: "FUNCTION_EXECUTED",
        hasEnv: !!context.env,
        hasKey: !!context.env.GAS_API_URL,
        GAS_API_URL: context.env.GAS_API_URL,
        path: new URL(context.request.url).pathname
    });
}