import { UserButton } from "@clerk/nextjs"
import { onBoardUser } from "../../lib/module/auth/actions";
import {
  Code2,
  Trophy,
  Users,
  Zap,
  Play,
  Star,
} from "lucide-react";
import {Button} from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription
} from "@/components/ui/card";
import {Badge} from "@/components/ui/badge";



export default async function Home(){
  await onBoardUser();
  const features = [
    {
      icon: <Code2 className="w-6 h-6" />,
      title: "Interactive Coding",
      description:
      "Practice with real-world coding challenges and get instant feedback on your solutions."
    },
    {
      icon: <Trophy className="w-6 h-6" />,
      title: "Track Progress",
      description:
      "Monitor your improvement with detailed analytics and achievement system."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Global Community",
      description:
      "Learn from thousands of developers worldwise and share your knowledge."
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Real-tie",
      description:
      "Practice with real-world coding challenges and get instant feedback on your solutions."
    }
  ];

   const stats = [
    { number: "50K+", label: "Problems Solved" },
    { number: "10K+", label: "Active Developers" },
    { number: "25+", label: "Programming Languages" },
    { number: "98%", label: "Success Rate" },
  ];

  const problemCategories = [
    {
      level: "Beginner",
      title: "Easy Problems",
      description:
        "Perfect for getting started with basic programming concepts and syntax.",
      count: "500+ Problems",
      color: "amber",
    },
    {
      level: "Intermediate",
      title: "Medium Problems",
      description:
        "Challenge yourself with data structures and algorithm problems.",
      count: "800+ Problems",
      color: "indigo",
    },
    {
      level: "Advanced",
      title: "Hard Problems",
      description:
        "Master complex algorithms and compete in programming contests.",
      count: "300+ Problems",
      color: "amber",
    },
  ];
  return (
    <div className="min-h-screen  transition-colors mt-24">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 pt-16
        bg-gradient-to-br from-indigo-50 via-white to-emerald-50
        dark:from-gray-950 dark:via-gray-900 dark:to-gray-950"
      >
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
         <Badge
            variant="secondary"
            className="
              mb-8
              px-6 py-2.5
              text-sm md:text-base
              bg-white dark:bg-slate-950
              text-emerald-600 dark:text-emerald-400
              border border-gray-200 dark:border-cyan-500/30
              hover:bg-emerald-50 dark:hover:bg-slate-900
              transition-all duration-300
            "
          >
            <Star className="w-5 h-5 mr-2 text-emerald-500 dark:text-cyan-400" />
            Join 10,000+ developers already coding
          </Badge>

          {/* Heading */}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black
            text-gray-900 dark:text-white leading-tight mb-6"
          >
            Master{" "}
            <span className="inline-flex items-center">
              <span className="text-indigo-600 dark:text-indigo-400 mx-1">&lt;</span>
              <span className="px-5 py-2 bg-indigo-600 dark:bg-indigo-500
                text-white rounded-xl shadow-lg -rotate-1"
              >
                Problem
              </span>
              <span className="text-indigo-600 dark:text-indigo-400 mx-1">/&gt;</span>
            </span>
            {" "}Solving
            <br />
            with{" "}
            <span className="px-5 py-2 bg-emerald-500 dark:bg-emerald-400
              text-white dark:text-gray-900 rounded-xl shadow-lg inline-block"
            >
              Code
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300
            max-w-3xl mx-auto mb-10"
          >
            Practice coding problems, compete with developers worldwide,
            and grow your skills with real-time feedback.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button
              size="lg"
              className="bg-emerald-500 hover:bg-emerald-600
              dark:bg-emerald-400 dark:hover:bg-emerald-500
              text-white dark:text-gray-900 shadow-lg"
            >
              <Play className="w-5 h-5 mr-2" />
              Start Coding
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="border-indigo-500 text-indigo-600
              dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-950"
            >
              Browse Problems
            </Button>
          </div>

          {/* Stats */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="
                  text-center
                  bg-white dark:bg-slate-950
                  border border-gray-200 dark:border-cyan-500/20
                  rounded-xl
                  px-4 py-6
                  hover:border-emerald-400/40
                  dark:hover:border-cyan-400/50
                  transition-all
                "
              >
                <div
                  className="
                    text-3xl md:text-4xl font-bold
                    text-emerald-600 dark:text-emerald-400
                    mb-2
                  "
                >
                  {stat.number}
                </div>

                <div
                  className="
                    text-gray-600 dark:text-slate-300
                    font-medium tracking-wide
                  "
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

     {/* Features Section */}
      <section
          id="features"
          className="py-24 bg-gradient-to-br from-indigo-50 via-white to-emerald-50
          dark:from-gray-950 dark:via-gray-900 dark:to-gray-950"
        >
          <div className="max-w-6xl mx-auto px-4">

            {/* Heading */}
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold
                text-gray-900 dark:text-white mb-6"
              >
                Everything you need to{" "}
                <span className="text-emerald-500 dark:text-emerald-400">
                  excel
                </span>
              </h2>

              <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300
                max-w-2xl mx-auto"
              >
                Powerful tools and structured practice to help you grow
                from beginner to confident problem solver.
              </p>
            </div>

            {/* Feature Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <Card
                  key={index}
                  className="group bg-white dark:bg-gray-900
                  border border-gray-200 dark:border-gray-700
                  hover:shadow-xl transition-all duration-300"
                >
                  <CardHeader>
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4
                      ${
                        index % 2 === 0
                          ? "bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-400"
                          : "bg-emerald-100 dark:bg-emerald-900 text-emerald-600 dark:text-emerald-400"
                      }`}
                    >
                      {feature.icon}
                    </div>

                    <CardTitle className="text-gray-900 dark:text-white">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>

                  <CardContent>
                    <CardDescription className="text-gray-600 dark:text-gray-300">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>

          </div>
      </section>

      {/* Problem Categories */}
      <section
          id="problems"
          className="py-24 bg-gradient-to-br from-indigo-50 via-white to-emerald-50
          dark:from-gray-950 dark:via-gray-900 dark:to-gray-950"
        >
          <div className="max-w-6xl mx-auto px-4">

            {/* Heading */}
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold
                text-gray-900 dark:text-white mb-6"
              >
                Choose your{" "}
                <span className="text-indigo-600 dark:text-indigo-400">
                  challenge
                </span>
              </h2>

              <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300
                max-w-2xl mx-auto"
              >
                From beginner-friendly puzzles to advanced algorithmic challenges
              </p>
            </div>

            {/* Categories */}
            <div className="grid md:grid-cols-3 gap-8">
              {problemCategories.map((category, index) => (
                <Card
                  key={index}
                  className={`group border-2 transition-all duration-300
                  hover:shadow-xl bg-white dark:bg-gray-900
                  ${
                    index % 2 === 0
                      ? "border-indigo-200 dark:border-indigo-800 hover:border-indigo-400"
                      : "border-emerald-200 dark:border-emerald-800 hover:border-emerald-400"
                  }`}
                >
                  <CardHeader>

                    {/* Level Badge */}
                    <Badge
                      variant="secondary"
                      className={`w-fit mb-2
                      ${
                        index % 2 === 0
                          ? "bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300"
                          : "bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300"
                      }`}
                    >
                      {category.level}
                    </Badge>

                    <CardTitle className="text-gray-900 dark:text-white">
                      {category.title}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <CardDescription className="text-gray-600 dark:text-gray-300">
                      {category.description}
                    </CardDescription>

                    {/* Problem Count */}
                    <div
                      className={`font-semibold
                      ${
                        index % 2 === 0
                          ? "text-indigo-600 dark:text-indigo-400"
                          : "text-emerald-600 dark:text-emerald-400"
                      }`}
                    >
                      {category.count}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

          </div>
      </section>

       {/* CTA Section */}
      <section
        className="py-24 rounded-md
        bg-gradient-to-r from-indigo-600 via-indigo-500 to-emerald-500
        dark:from-indigo-600 dark:via-indigo-500 dark:to-emerald-400"
      >
        <div className="max-w-4xl mx-auto text-center px-4">

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to start your coding journey?
          </h2>

          <p className="text-lg md:text-xl text-white/90 mb-10">
            Join thousands of developers improving their problem-solving skills every day.
          </p>

          <Button
            size="lg"
            className="bg-white text-indigo-700
            hover:bg-gray-100 shadow-xl
            px-8 py-6 text-lg font-semibold"
          >
            Get Started for Free
          </Button>

        </div>
      </section>
    </div>
  );
}