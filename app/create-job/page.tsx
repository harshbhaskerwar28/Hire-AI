"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Brain,
  Target,
  Users,
  MapPin,
  DollarSign,
  Clock,
  Plus,
  X,
  Wand2,
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

const steps = [
  { id: 1, title: "Job Details", icon: Target },
  { id: 2, title: "Requirements", icon: Users },
  { id: 3, title: "AI Configuration", icon: Brain },
]

const skillSuggestions = [
  "JavaScript",
  "React",
  "Node.js",
  "Python",
  "Java",
  "TypeScript",
  "AWS",
  "Docker",
  "Kubernetes",
  "MongoDB",
  "PostgreSQL",
  "Redis",
  "Machine Learning",
  "AI",
  "LangChain",
  "RAG",
  "LLM",
  "TensorFlow",
]

export default function CreateJob() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    salary: "",
    experience: "",
    skills: [] as string[],
    aiQuery: "",
  })

  const [newSkill, setNewSkill] = useState("")

  const addSkill = (skill: string) => {
    if (skill && !formData.skills.includes(skill)) {
      setFormData((prev) => ({
        ...prev,
        skills: [...prev.skills, skill],
      }))
    }
    setNewSkill("")
  }

  const removeSkill = (skill: string) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skill),
    }))
  }

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1)
    } else {
      // Navigate to search with the job data
      router.push("/search")
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const generateAIQuery = () => {
    const { title, skills, location, experience } = formData
    const skillsText = skills.length > 0 ? skills.join(", ") : "relevant skills"
    const locationText = location || "any location"
    const experienceText = experience || "any experience level"

    const query = `We are looking for a ${title} with experience in ${skillsText}, located in ${locationText}, with ${experienceText} years of experience.`

    setFormData((prev) => ({ ...prev, aiQuery: query }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50"
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <Button variant="ghost" className="hover:bg-blue-50">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>

            <div className="flex items-center space-x-3">
              <Brain className="w-6 h-6 text-blue-600" />
              <h1 className="text-xl font-bold text-gray-900">Create New Job</h1>
            </div>
          </div>
        </div>
      </motion.header>

      <div className="container mx-auto px-6 py-8">
        {/* Progress Steps */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center justify-center space-x-8">
            {steps.map((step, index) => (
              <motion.div key={step.id} className="flex items-center space-x-2" whileHover={{ scale: 1.05 }}>
                <motion.div
                  className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                    currentStep >= step.id
                      ? "bg-blue-600 border-blue-600 text-white"
                      : "bg-white border-gray-300 text-gray-400"
                  }`}
                  animate={{
                    scale: currentStep === step.id ? 1.1 : 1,
                    boxShadow:
                      currentStep === step.id ? "0 0 20px rgba(59, 130, 246, 0.5)" : "0 0 0px rgba(59, 130, 246, 0)",
                  }}
                >
                  <step.icon className="w-5 h-5" />
                </motion.div>
                <span className={`font-medium ${currentStep >= step.id ? "text-blue-600" : "text-gray-400"}`}>
                  {step.title}
                </span>
                {index < steps.length - 1 && (
                  <motion.div
                    className={`w-16 h-0.5 mx-4 transition-all duration-300 ${
                      currentStep > step.id ? "bg-blue-600" : "bg-gray-300"
                    }`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: currentStep > step.id ? 1 : 0 }}
                    transition={{ duration: 0.5 }}
                  />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Form Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="max-w-2xl mx-auto"
        >
          <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
            <CardHeader className="text-center">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <Sparkles className="w-8 h-8 text-white" />
              </motion.div>
              <CardTitle className="text-2xl font-bold">{steps.find((s) => s.id === currentStep)?.title}</CardTitle>
              <CardDescription>
                Step {currentStep} of {steps.length}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              <AnimatePresence mode="wait">
                {currentStep === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    className="space-y-6"
                  >
                    <div className="space-y-2">
                      <Label htmlFor="title" className="text-sm font-medium">
                        Job Title
                      </Label>
                      <Input
                        id="title"
                        placeholder="e.g., Senior Backend Engineer"
                        value={formData.title}
                        onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                        className="border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description" className="text-sm font-medium">
                        Job Description
                      </Label>
                      <Textarea
                        id="description"
                        placeholder="Describe the role, responsibilities, and what you're looking for..."
                        rows={4}
                        value={formData.description}
                        onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                        className="border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="location" className="text-sm font-medium flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          Location
                        </Label>
                        <Input
                          id="location"
                          placeholder="e.g., San Francisco, Remote"
                          value={formData.location}
                          onChange={(e) => setFormData((prev) => ({ ...prev, location: e.target.value }))}
                          className="border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="salary" className="text-sm font-medium flex items-center">
                          <DollarSign className="w-4 h-4 mr-1" />
                          Salary Range
                        </Label>
                        <Input
                          id="salary"
                          placeholder="e.g., $120k - $180k"
                          value={formData.salary}
                          onChange={(e) => setFormData((prev) => ({ ...prev, salary: e.target.value }))}
                          className="border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="experience" className="text-sm font-medium flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        Years of Experience
                      </Label>
                      <Input
                        id="experience"
                        placeholder="e.g., 5-8 years"
                        value={formData.experience}
                        onChange={(e) => setFormData((prev) => ({ ...prev, experience: e.target.value }))}
                        className="border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                  </motion.div>
                )}

                {currentStep === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    className="space-y-6"
                  >
                    <div className="space-y-4">
                      <Label className="text-sm font-medium">Required Skills</Label>

                      <div className="flex space-x-2">
                        <Input
                          placeholder="Add a skill..."
                          value={newSkill}
                          onChange={(e) => setNewSkill(e.target.value)}
                          onKeyPress={(e) => e.key === "Enter" && addSkill(newSkill)}
                          className="border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                        />
                        <Button
                          type="button"
                          onClick={() => addSkill(newSkill)}
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>

                      {formData.skills.length > 0 && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-wrap gap-2">
                          {formData.skills.map((skill, index) => (
                            <motion.div
                              key={skill}
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ delay: index * 0.1 }}
                            >
                              <Badge
                                variant="secondary"
                                className="bg-blue-100 text-blue-800 hover:bg-blue-200 cursor-pointer"
                                onClick={() => removeSkill(skill)}
                              >
                                {skill}
                                <X className="w-3 h-3 ml-1" />
                              </Badge>
                            </motion.div>
                          ))}
                        </motion.div>
                      )}

                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-600">Suggested Skills</Label>
                        <div className="flex flex-wrap gap-2">
                          {skillSuggestions
                            .filter((skill) => !formData.skills.includes(skill))
                            .slice(0, 8)
                            .map((skill) => (
                              <motion.div key={skill} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Badge
                                  variant="outline"
                                  className="cursor-pointer hover:bg-blue-50 hover:border-blue-300"
                                  onClick={() => addSkill(skill)}
                                >
                                  <Plus className="w-3 h-3 mr-1" />
                                  {skill}
                                </Badge>
                              </motion.div>
                            ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {currentStep === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    className="space-y-6"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="aiQuery" className="text-sm font-medium">
                          AI Search Query
                        </Label>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={generateAIQuery}
                          className="border-purple-200 hover:bg-purple-50"
                        >
                          <Wand2 className="w-4 h-4 mr-1" />
                          Generate
                        </Button>
                      </div>

                      <Textarea
                        id="aiQuery"
                        placeholder="Describe what you're looking for in natural language..."
                        rows={4}
                        value={formData.aiQuery}
                        onChange={(e) => setFormData((prev) => ({ ...prev, aiQuery: e.target.value }))}
                        className="border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                      />

                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <div className="flex items-start space-x-2">
                          <Brain className="w-5 h-5 text-blue-600 mt-0.5" />
                          <div>
                            <h4 className="font-medium text-blue-900">AI Search Preview</h4>
                            <p className="text-sm text-blue-700 mt-1">
                              Our AI agents will search across LinkedIn, GitHub, Stack Overflow, and other platforms to
                              find candidates matching your criteria.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation Buttons */}
              <div className="flex justify-between pt-6 border-t">
                <Button
                  variant="outline"
                  onClick={handleBack}
                  disabled={currentStep === 1}
                  className="border-gray-200 hover:bg-gray-50"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>

                <Button
                  onClick={handleNext}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                >
                  {currentStep === 3 ? "Start AI Search" : "Next"}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
