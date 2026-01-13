import{NextResponse} from "next/server";
import { getCurrentUser, currentUserRole } from "@/lib/module/auth/actions";
import { getJudge0LanguageId } from "@/lib/judge0";

export async function POST(request) {
    try {
        const userRole = await currentUserRole();
        const user = await getCurrentUser();

        if(userRole !== userRole.ADMIN) {
            return NextResponse.json({
                error: "Unauthorized",
                status: 401
            })
        };


        const body  = await request.json();

        const { 
            title,
            description,
            difficulty,
            tags,
            examples,
            constraints,
            testCases,
            codeSnippet,
            referenceSolutions,
        } = body;

        if (!title || !description || !difficulty) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        if (!Array.isArray(testCases) || testCases.length == 0) {
            return NextResponse.json(
                { error: "At least one test case in required"},
                { status : 400 }
            );
        };

        if(!referenceSolutions || typeof referenceSolutions !== "object") {
            return NextResponse.json(
                { error: "Reference solutions must be provided for all supported languages"},
                { status: 400 }
            );
        };

        for (const [language, solutionCode] of Object.entries(referenceSolutions)) {
            const languageId = getJudge0LanguageId(language);

            if(!languageId) {
                return NextResponse.json(
                    { error : `Unsupported language : ${language}`},
                    { status: 400 }
                )
            };

            const submission = testCases.map(( input,  output) => ({
                source_code: solutionCode,
                language_id: languageId,
                stdin: input,
                expected_output: output,
            }));

            const submissionResult = await submitBatch(submission);

            const tokens = submissionResult.map((res)=>res.token)

            const results = await pollBatchResults(tokens);

            for(let i = 0; i < results.length; i++) {
                const result = results[i];

                if(result.status.id !== 3){
                    return NextResponse.json(
                        {
                            error: `Validation failed for ${language}`,
                            testCases: {
                                input: submission[i].stdin,
                                expectedOutput: submission[i].expected_output,
                                actualOutput: result.stdout,
                                error: result.stderr || result.code_output
                            },
                            default: result
                        },
                        {status: 400}
                    );
                }

            };
        };

        // save the problem to db;
        const newProblem = await db.problem.create({
            data:{
                title,
                description,
                difficulty,
                tags,
                examples,
                constraints,
                testCases,
                codeSnippet,
                referenceSolutions,
                userId: user.id,
            }
        });

        return NextResponse.json(
            {
                success: true,
                message: "Problem created successfully!",
                data: {
                newProblem,
                },
            },
            {
                status: 201,
            }
            );
    } catch (error) {
        console.error("Database error : ", error);
        return NextResponse.json(
            { error: "Failed to save problem to database!"},
            { status: 500}
        );
    }
}