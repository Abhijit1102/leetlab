export function getJudge0LanguageId(language){
    const languageMap = {
        "PYTHON" : 71,
        "JAVASCRIPT" : 63,
        "JAVA": 62,
        "CPP": 54,
        "GO": 60
    }
    return languageMap[language.toUpperCase()];
};

export async function submitBatch(submissions){
    const {data} = await axios.post(
        `${process.env.JUDGE0_API_URL}/submission/batch?`,
        {submissions}
    );

    console.log("Batch submission response : ",data);
    return data;
};

export async function pollBatchResults(tokens) {
    while(True){
        const { data } = await axios.get(
            `${process.env.JUDGE0_API_URL}/submissions/batch`,
            {
                params: {
                    tokens: tokens.join(","),
                    base64_encoded: false,
                }
            },
        );

        console.log("Data : ", data);

        const results = data.submissions;

        if(results.length === tokens.length) {
            return results;
        }

        const isAllDone = results.every(
            (r)=>r.status.id !== 1 && r.status.id !== 2
        );

        if(isAllDone) return results;

        await sleep(1000);
    }
};

export const sleep = (ms) => new Promise(
    (resolve) => setTimeout(resolve, ms)
);