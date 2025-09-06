"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Brain,
  Users,
  Mail,
  TrendingUp,
  Search,
  Plus,
  Sparkles,
  Target,
  ArrowRight,
  BarChart3,
  UserCheck,
  FileText,
} from "lucide-react"
import Link from "next/link"

const stats = [
  { label: "Active Jobs", value: "24", icon: Target, color: "text-blue-500" },
  { label: "Candidates Found", value: "1,247", icon: Users, color: "text-green-500" },
  { label: "Emails Sent", value: "892", icon: Mail, color: "text-purple-500" },
  { label: "Success Rate", value: "68%", icon: TrendingUp, color: "text-orange-500" },
]

const recentJobs = [
  { title: "Senior Backend Engineer", candidates: 45, status: "Active", progress: 75 },
  { title: "Frontend React Developer", candidates: 32, status: "Screening", progress: 60 },
  { title: "DevOps Engineer", candidates: 28, status: "Outreach", progress: 40 },
  { title: "AI/ML Engineer", candidates: 67, status: "Active", progress: 85 },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
    },
  },
}

export default function Dashboard() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  return (
    <div className="min-h-screen">
      {/* Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100 }}
        className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50"
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center"
              >
                <Brain className="w-6 h-6 text-white" />
              </motion.div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  HireAI
                </h1>
                <p className="text-sm text-gray-500">AI-Powered Hiring Copilot</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Link href="/create-job">
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  New Job
                </Button>
              </Link>
              <Link href="/search">
                <Button variant="outline" className="border-blue-200 hover:bg-blue-50">
                  <Search className="w-4 h-4 mr-2" />
                  Search Candidates
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </motion.header>

      <div className="container mx-auto px-6 py-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.h2
            className="text-4xl md:text-6xl font-bold mb-4 pb-2 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent"
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{
              duration: 3,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          >
            Welcome to the Future of Hiring
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto"
          >
            Leverage AI agents to find, screen, and hire the perfect candidates automatically
          </motion.p>

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
            className="flex items-center justify-center space-x-2 text-sm text-gray-500"
          >
            <Sparkles className="w-4 h-4 text-yellow-500" />
            <span>Built by Team X</span>
            <Sparkles className="w-4 h-4 text-yellow-500" />
          </motion.div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              onHoverStart={() => setHoveredCard(index)}
              onHoverEnd={() => setHoveredCard(null)}
            >
              <Card className="relative overflow-hidden border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10"
                  initial={{ x: "-100%" }}
                  animate={{ x: hoveredCard === index ? "0%" : "-100%" }}
                  transition={{ duration: 0.3 }}
                />
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                      <motion.p
                        className="text-3xl font-bold text-gray-900"
                        animate={{ scale: hoveredCard === index ? 1.1 : 1 }}
                        transition={{ duration: 0.2 }}
                      >
                        {stat.value}
                      </motion.p>
                    </div>
                    <motion.div animate={{ rotate: hoveredCard === index ? 360 : 0 }} transition={{ duration: 0.5 }}>
                      <stat.icon className={`w-8 h-8 ${stat.color}`} />
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          <Link href="/create-job" className="block h-full">
            <motion.div whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }} className="h-full">
              <Card className="cursor-pointer border-0 shadow-lg bg-gradient-to-br from-blue-500 to-blue-600 text-white overflow-hidden h-full">
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="flex items-center justify-between mb-4">
                    <Plus className="w-8 h-8" />
                    <ArrowRight className="w-5 h-5 opacity-70" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Create New Job</h3>
                  <p className="text-blue-100">Start your AI-powered candidate search</p>
                </CardContent>
                <motion.div
                  className="absolute -bottom-2 -right-2 w-20 h-20 bg-white/10 rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                />
              </Card>
            </motion.div>
          </Link>

          <Link href="/search" className="block h-full">
            <motion.div whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }} className="h-full">
              <Card className="cursor-pointer border-0 shadow-lg bg-gradient-to-br from-purple-500 to-purple-600 text-white overflow-hidden h-full">
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="flex items-center justify-between mb-4">
                    <Search className="w-8 h-8" />
                    <ArrowRight className="w-5 h-5 opacity-70" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Search Candidates</h3>
                  <p className="text-purple-100">Find perfect matches with AI</p>
                </CardContent>
                <motion.div
                  className="absolute -top-2 -left-2 w-16 h-16 bg-white/10 rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                />
              </Card>
            </motion.div>
          </Link>

          <Link href="/resume-parser" className="block h-full">
            <motion.div whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }} className="h-full">
              <Card className="cursor-pointer border-0 shadow-lg bg-gradient-to-br from-green-500 to-green-600 text-white overflow-hidden h-full">
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="flex items-center justify-between mb-4">
                    <FileText className="w-8 h-8" />
                    <ArrowRight className="w-5 h-5 opacity-70" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Parse Resumes</h3>
                  <p className="text-green-100">Extract insights from resumes</p>
                </CardContent>
                <motion.div
                  className="absolute -bottom-2 -left-2 w-16 h-16 bg-white/10 rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                />
              </Card>
            </motion.div>
          </Link>

          <Link href="/analytics" className="block h-full">
            <motion.div whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }} className="h-full">
              <Card className="cursor-pointer border-0 shadow-lg bg-gradient-to-br from-orange-500 to-orange-600 text-white overflow-hidden h-full">
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="flex items-center justify-between mb-4">
                    <BarChart3 className="w-8 h-8" />
                    <ArrowRight className="w-5 h-5 opacity-70" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Analytics</h3>
                  <p className="text-orange-100">Track hiring performance</p>
                </CardContent>
                <motion.div
                  className="absolute -top-2 -right-2 w-16 h-16 bg-white/10 rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                />
              </Card>
            </motion.div>
          </Link>
        </motion.div>

        {/* Recent Jobs */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl font-bold text-gray-900">Recent Jobs</CardTitle>
                  <CardDescription>Track your active hiring campaigns</CardDescription>
                </div>
                <Link href="/jobs">
                  <Button variant="outline" className="border-blue-200 hover:bg-blue-50">
                    View All
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentJobs.map((job, index) => (
                  <motion.div
                    key={job.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                    whileHover={{ scale: 1.01, x: 5 }}
                    className="flex items-center justify-between p-4 rounded-lg border border-gray-100 hover:border-blue-200 hover:bg-blue-50/50 transition-all duration-200"
                  >
                    <div className="flex items-center space-x-4">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                        className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center"
                      >
                        <UserCheck className="w-6 h-6 text-white" />
                      </motion.div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{job.title}</h4>
                        <p className="text-sm text-gray-500">{job.candidates} candidates found</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <Badge
                          variant={job.status === "Active" ? "default" : "secondary"}
                          className={job.status === "Active" ? "bg-green-100 text-green-800" : ""}
                        >
                          {job.status}
                        </Badge>
                        <div className="flex items-center space-x-2 mt-2">
                          <Progress value={job.progress} className="w-20" />
                          <span className="text-sm text-gray-500">{job.progress}%</span>
                        </div>
                      </div>
                      <ArrowRight className="w-5 h-5 text-gray-400" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
