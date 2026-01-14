"use client";
import { Editor } from "@monaco-editor/react";
import {   
  sampleArrayProblem,
  sampleBinarySearchProblem,
  sampleDPProblem }  from "@/sampleData";
import { useState } from "react";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
    Plus,
    Trash2,
    Code2,
    FileText,
    Lightbulb,
    BookOpen,
    CheckCircle2,
    Download
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

const problemSchema = z.object({
    title:z.string().min(3, "Title must be at least 3 characters"),
    description: z.string().min(10, "Description must be at least 10 characters"),
    difficulty: z.enum(["EASY", "MEDIUM", "HARD"]),
    tags: z.array(z.string()).min(1,"At least one tag is required"),
    constraints: z.string().min(1, "Constraints are required"),
    hints: z.string().optional(),
    editorial: z.string().optional(),
    testCases: z.array(
        z.object({
            input: z.string().min(1, "Input is required!"),
            output: z.string().min(1, "Output is required!"),

        })
    ).min(1, "At least one test case is required!"),
    examples: z.object({
        JAVASCRIPT: z.object({
            input: z.string().min(1, "Input is required!"),
            output: z.string().min(1, "Output is required!"),
            explanation: z.string().optional(),
        }),
        PYTHON: z.object({
            input: z.string().min(1, "Input is required!"),
            output: z.string().min(1, "Output is required!"),
            explanation: z.string().optional(),
        }),
        JAVA: z.object({
            input: z.string().min(1, "Input is required!"),
            output: z.string().min(1, "Output is required!"),
            explanation: z.string().optional(),
        }),
    }),
    codeSnippets: z.object({
        JAVASCRIPT: z.string().min(1, "JavaScript code snippet is required"),
        PYTHON: z.string().min(1, "Python code snippet is required"),
        JAVA: z.string().min(1, "JavaScript code snippet is required"),
    }),
    referenceSolutions: z.object({
        JAVASCRIPT: z.string().min(1, "JavaScript Solution is required"),
        PYTHON: z.string().min(1, "Python solution is required"),
        JAVA: z.string().min(1, "Java solution is required"),
    })

});

const CodeEditor =({ value, onChange, language = "javascript"}) =>{
    const languageMap = {
        javascript: "javascript",
        python: "python",
        java: "java"
    };

    return (
        <div className="border rounded-md bg-slate-950 text-slate-50">
            <div className="px-4 py-2 bg-slate-800 border-b text-sm font-mono">
                {language}
            </div>
            <div className="h-[300px] w-full">
                <Editor 
                    height="300px"
                    defaultLanguage={languageMap[language]}
                    theme="vs-dark"
                    value={value}
                    onChange={onChange}
                    options={{
                        minimap: { enabled: false },
                        fontSize: 18,
                        lineNumbers: "on",
                        readOnly: false,
                        wordWrap: "on",
                        formatOnPaste: true,
                        formatOnType: true,
                        automaticLayout: true,
                    }}
                />
            </div>
        </div>
    )


};


export default function CreateProblemForm() {
    const router = useRouter();
    const [sampleType, setSampleType] = useState("DP");
    const [isLoading, setIsLoading] = useState(false);

    const SAMPLE_MAP = {
        ARRAY: sampleArrayProblem,
        BINARY_SEARCH: sampleBinarySearchProblem,
        DP: sampleDPProblem,
    };


    const form = useForm({
        resolver: zodResolver(problemSchema),
        defaultValues:{
            difficulty: "EASY",
            testCases: [{ input: "", output: "" }],
            tags: ["string", "DP"],
            examples: {
                JAVASCRIPT: { input: "", output: "", explanation: "" },
                PYTHON: { input: "", output: "", explanation: "" },
                JAVA: { input: "", output: "", explanation: "" },
            },
            codeSnippets: {
                JAVASCRIPT: "function solution() {\n  // Write your code here\n}",
                PYTHON: "def solution():\n    # Write your code here\n    pass",
                JAVA: "public class Solution {\n    public static void main(String[] args) {\n        // Write your code here\n    }\n}",
            },
            referenceSolutions: {
                JAVASCRIPT: "// Add your reference solution here",
                PYTHON: "# Add your reference solution here",
                JAVA: "// Add your reference solution here",
            },
        },
    });

    const { register, control, handleSubmit, reset, formState:{errors} } = form;

    const { 
        fields: testCaseFields,
        append: appendTestCase,
        remove: removeTestCase,
        replace: replaceTestCases
    } = useFieldArray({
        control,
        name:"testCases",
    })

    const { 
        fields: tagFields,
        append: appendTag,
        remove: removeTag,
        replace: replaceTag,
    } = useFieldArray({
        control,
        name:"tags",
    })

    const onSubmit = async(values) => {
        try {
            setIsLoading(true);
            const response = await fetch("/api/create-problem",{
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body:JSON.stringify(values)
            });

            const data = await response.json();

            if (!response.ok) {
              throw new Error(data.message || "Failed to create problem");
            };

            toast.success(data.message || "Problem created successfully");
            router.push("/problems")
        } catch (error) {
            console.error("Error creating problem : ", error);
            toast.error(error.message || "Failed to create problem");
        } finally {
            setIsLoading(false);
        }
    };

    const loadSampleData = () => {
        const sample = SAMPLE_MAP[sampleType];
        if (!sample) return;

        // Reset the form with proper structure
        reset({
            ...sample,
            tags: sample.tags || [],
            testCases: sample.testCases || [{ input: "", output: "" }],
            examples: sample.examples || {
            JAVASCRIPT: { input: "", output: "", explanation: "" },
            PYTHON: { input: "", output: "", explanation: "" },
            JAVA: { input: "", output: "", explanation: "" },
            },
            codeSnippets: sample.codeSnippets || {
            JAVASCRIPT: "",
            PYTHON: "",
            JAVA: "",
            },
            referenceSolutions: sample.referenceSolutions || {
            JAVASCRIPT: "",
            PYTHON: "",
            JAVA: "",
            },
        });

        toast.success(`${sample.title} loaded`);
    };

    return (
    <div className="container mx-auto max-w-7xl px-4 py-8 bg-background text-foreground">
        <Card className="border border-border bg-card shadow-xl dark:shadow-[0_0_30px_rgba(56,189,248,0.12)]">
        <CardHeader className="pb-6 border-b border-border bg-muted/40 dark:bg-muted/20">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <CardTitle className="text-3xl font-bold tracking-wide flex items-center gap-3">
                <FileText className="w-8 h-8 text-sky-500 dark:text-sky-400" />
                Create Problem
            </CardTitle>

            <div className="flex flex-col md:flex-row gap-3">
                <div className="flex gap-2 border border-border rounded-md overflow-hidden p-1">
                    {(["ARRAY", "BINARY_SEARCH", "DP"]).map((t) => (
                        <Button
                        key={t}
                        size="sm"
                        variant={sampleType === t ? "default" : "outline"}
                        onClick={() => setSampleType(t)}
                        >
                        {t}
                        </Button>
                    ))}

                    <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        disabled={isLoading}
                        onClick={loadSampleData}
                        className="gap-2"
                        >
                        <Download className="w-4 h-4" />
                        Load Sample
                    </Button>
                </div>

                
            </div>
            </div>
            <Separator className="mt-6" />
        </CardHeader>

        <CardContent className="p-6">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
            {/* ================= BASIC INFO ================= */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                <Label className="text-lg font-semibold">Title</Label>
                <Input
                    {...register("title")}
                    placeholder="Enter problem title"
                    className="mt-2 bg-background border-border focus-visible:ring-2 focus-visible:ring-sky-400/40"
                />
                {errors.title && (
                    <p className="text-sm text-red-500 mt-1">
                    {errors.title.message}
                    </p>
                )}
                </div>

                <div className="md:col-span-2">
                <Label className="text-lg font-semibold">Description</Label>
                <Textarea
                    {...register("description")}
                    placeholder="Enter problem description"
                    className="mt-2 min-h-32 resize-y bg-background border-border focus-visible:ring-2 focus-visible:ring-sky-400/40"
                />
                {errors.description && (
                    <p className="text-sm text-red-500 mt-1">
                    {errors.description.message}
                    </p>
                )}
                </div>

                <div>
                <Label className="text-lg font-semibold">Difficulty</Label>
                <Controller
                    name="difficulty"
                    control={control}
                    render={({ field }) => (
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Select difficulty" />
                        </SelectTrigger>
                        <SelectContent>
                        <SelectItem value="EASY">
                            <Badge className="bg-green-100 text-green-800">Easy</Badge>
                        </SelectItem>
                        <SelectItem value="MEDIUM">
                            <Badge className="bg-amber-100 text-amber-800">Medium</Badge>
                        </SelectItem>
                        <SelectItem value="HARD">
                            <Badge className="bg-red-100 text-red-800">Hard</Badge>
                        </SelectItem>
                        </SelectContent>
                    </Select>
                    )}
                />
                </div>
            </div>

            {/* ================= TAGS ================= */}
            <Card className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200/40">
                <CardHeader>
                <div className="flex justify-between items-center">
                    <CardTitle className="text-xl flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-amber-600" />
                    Tags
                    </CardTitle>
                    <Button
                        type="button"
                        size="sm"
                        onClick={() => appendTag("")}
                    >

                    <Plus className="w-4 h-4" /> Add Tag
                    </Button>
                </div>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {tagFields.map((field, index) => (
                    <div key={field.id} className="flex gap-2">
                    <Input
                        {...register(`tags.${index}`)}
                        placeholder="Enter tag"
                        className="bg-background border-border"
                    />
                    <Button
                        type="button"
                        variant="ghost"
                        onClick={() => removeTag(index)}
                        disabled={tagFields.length === 1}
                    >
                        <Trash2 className="w-4 h-4 text-red-500" />
                    </Button>
                    </div>
                ))}
                </CardContent>
            </Card>

            {/* ================= TEST CASES ================= */}
            <Card className="bg-green-50 dark:bg-green-950/20 border border-green-200/40">
                <CardHeader>
                <div className="flex justify-between items-center">
                    <CardTitle className="text-xl flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    Test Cases
                    </CardTitle>
                    <Button
                    size="sm"
                    onClick={() => appendTestCase({ input: "", output: "" })}
                    className="gap-2"
                    >
                    <Plus className="w-4 h-4" /> Add Test Case
                    </Button>
                </div>
                </CardHeader>

                <CardContent className="space-y-6">
                {testCaseFields.map((field, index) => (
                    <Card key={field.id} className="bg-background border border-border">
                    <CardHeader>
                        <div className="flex justify-between items-center">
                        <CardTitle>Test Case #{index + 1}</CardTitle>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeTestCase(index)}
                            disabled={testCaseFields.length === 1}
                            className="text-red-500 gap-2"
                        >
                            <Trash2 className="w-4 h-4" /> Remove
                        </Button>
                        </div>
                    </CardHeader>

                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Textarea
                        {...register(`testCases.${index}.input`)}
                        placeholder="Input"
                        className="min-h-24 font-mono bg-background border-border"
                        />
                        <Textarea
                        {...register(`testCases.${index}.output`)}
                        placeholder="Output"
                        className="min-h-24 font-mono bg-background border-border"
                        />
                    </CardContent>
                    </Card>
                ))}
                </CardContent>
            </Card>

            {/* ================= CODE SECTIONS ================= */}
            {["JAVASCRIPT", "PYTHON", "JAVA"].map((language) => (
                <Card
                key={language}
                className="bg-slate-50 dark:bg-slate-950/30 border border-border"
                >
                <CardHeader>
                    <CardTitle className="text-xl flex items-center gap-2">
                    <Code2 className="w-5 h-5 text-sky-500" />
                    {language}
                    </CardTitle>
                </CardHeader>

                <CardContent className="space-y-6">
                    {/* Starter Code */}
                    <Card className="border border-border bg-background">
                    <CardHeader>
                        <CardTitle className="text-lg">Starter Code Template</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Controller
                        name={`codeSnippets.${language}`}
                        control={control}
                        render={({ field }) => (
                            <CodeEditor
                            value={field.value}
                            onChange={field.onChange}
                            language={language.toLowerCase()}
                            />
                        )}
                        />
                    </CardContent>
                    </Card>

                    {/* Reference Solution */}
                    <Card className="border border-border bg-background">
                    <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                        Reference Solution
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Controller
                        name={`referenceSolutions.${language}`}
                        control={control}
                        render={({ field }) => (
                            <CodeEditor
                            value={field.value}
                            onChange={field.onChange}
                            language={language.toLowerCase()}
                            />
                        )}
                        />
                    </CardContent>
                    </Card>

                    {/* Example */}
                    <Card className="border border-border bg-background">
                    <CardHeader>
                        <CardTitle className="text-lg">Example</CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Textarea
                        {...register(`examples.${language}.input`)}
                        placeholder="Input"
                        className="font-mono bg-background border-border"
                        />
                        <Textarea
                        {...register(`examples.${language}.output`)}
                        placeholder="Output"
                        className="font-mono bg-background border-border"
                        />
                        <Textarea
                        {...register(`examples.${language}.explanation`)}
                        placeholder="Explanation"
                        className="md:col-span-2 bg-background border-border"
                        />
                    </CardContent>
                    </Card>
                </CardContent>
                </Card>
            ))}

            {/* ================= ADDITIONAL INFO ================= */}
            <Card className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200/40">
                <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-amber-600" />
                    Additional Information
                </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                <Textarea
                    {...register("constraints")}
                    placeholder="Constraints"
                    className="min-h-24 font-mono bg-background border-border"
                />
                <Textarea
                    {...register("hints")}
                    placeholder="Hints (Optional)"
                    className="min-h-24 bg-background border-border"
                />
                <Textarea
                    {...register("editorial")}
                    placeholder="Editorial (Optional)"
                    className="min-h-32 bg-background border-border"
                />
                </CardContent>
            </Card>

            {/* ================= SUBMIT ================= */}
            <div className="flex justify-end">
                <Button
                type="submit"
                size="lg"
                disabled={isLoading}
                className="gap-2 bg-sky-500 hover:bg-sky-600 text-white dark:shadow-[0_0_15px_rgba(56,189,248,0.35)]"
                >
                {isLoading ? (
                    <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Creating...
                    </>
                ) : (
                    <>
                    <Plus className="w-5 h-5" />
                    Create Problem
                    </>
                )}
                </Button>
            </div>
            </form>
        </CardContent>
        </Card>
    </div>
);

};