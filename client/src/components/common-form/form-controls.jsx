"use client"

import { Input } from "../ui/input"
import { Label } from "../ui/label"
// import { Badge } from "../ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { Textarea } from "../ui/textarea"
import {
  Type,
  ChevronDown,
  FileText,
  Hash,
  Mail,
  Lock,
  DollarSign,
  Calendar,
  Phone,
  Globe,
  Sparkles,
} from "lucide-react"

function FormControls({ formControls = [], formData, setFormData }) {
  function getFieldIcon(controlItem) {
    switch (controlItem.componentType) {
      case "input":
        switch (controlItem.type) {
          case "email":
            return <Mail className="w-4 h-4" />
          case "password":
            return <Lock className="w-4 h-4" />
          case "number":
            return controlItem.name === "pricing" ? <DollarSign className="w-4 h-4" /> : <Hash className="w-4 h-4" />
          case "tel":
            return <Phone className="w-4 h-4" />
          case "url":
            return <Globe className="w-4 h-4" />
          case "date":
            return <Calendar className="w-4 h-4" />
          default:
            return <Type className="w-4 h-4" />
        }
      case "select":
        return <ChevronDown className="w-4 h-4" />
      case "textarea":
        return <FileText className="w-4 h-4" />
      default:
        return <Type className="w-4 h-4" />
    }
  }

  function getFieldType(controlItem) {
    switch (controlItem.componentType) {
      case "input":
        return "Input Field"
      case "select":
        return "Selection"
      case "textarea":
        return "Text Area"
      default:
        return "Field"
    }
  }

  function isRequired(controlItem) {
    // You can add logic here to determine if a field is required
    return ["title", "userEmail", "password", "userName", "pricing"].includes(controlItem.name)
  }

  function renderComponentByType(getControlItem) {
    let element = null
    const currentControlItemValue = formData[getControlItem.name] || ""

    switch (getControlItem.componentType) {
      case "input":
        element = (
          <div className="relative group">
            <Input
              id={getControlItem.name}
              name={getControlItem.name}
              placeholder={getControlItem.placeholder}
              type={getControlItem.type}
              value={currentControlItemValue}
              onChange={(event) =>
                setFormData({
                  ...formData,
                  [getControlItem.name]: event.target.value,
                })
              }
              className="pl-10 border-gray-300 focus:border-purple-500 focus:ring-purple-500 transition-all duration-200 bg-white/50 backdrop-blur-sm"
            />
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-purple-500 transition-colors duration-200">
              {getFieldIcon(getControlItem)}
            </div>
          </div>
        )
        break
      case "select":
        element = (
          <div className="relative group">
            <Select
              onValueChange={(value) =>
                setFormData({
                  ...formData,
                  [getControlItem.name]: value,
                })
              }
              value={currentControlItemValue}
            >
              <SelectTrigger className="w-full pl-10 border-gray-300 focus:border-purple-500 focus:ring-purple-500 transition-all duration-200 bg-white/50 backdrop-blur-sm">
                <SelectValue
                  placeholder={getControlItem.placeholder || `Select ${getControlItem.label.toLowerCase()}`}
                />
              </SelectTrigger>
              <SelectContent className="bg-white/95 backdrop-blur-md border-gray-200 shadow-xl">
                {getControlItem.options && getControlItem.options.length > 0
                  ? getControlItem.options.map((optionItem) => (
                      <SelectItem
                        key={optionItem.id}
                        value={optionItem.id}
                        className="hover:bg-purple-50 focus:bg-purple-50 transition-colors duration-200"
                      >
                        {optionItem.label}
                      </SelectItem>
                    ))
                  : null}
              </SelectContent>
            </Select>
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-purple-500 transition-colors duration-200 pointer-events-none">
              {getFieldIcon(getControlItem)}
            </div>
          </div>
        )
        break
      case "textarea":
        element = (
          <div className="relative group">
            <Textarea
              id={getControlItem.name}
              name={getControlItem.name}
              placeholder={getControlItem.placeholder}
              value={currentControlItemValue}
              onChange={(event) =>
                setFormData({
                  ...formData,
                  [getControlItem.name]: event.target.value,
                })
              }
              className="pl-10 pt-3 min-h-[100px] border-gray-300 focus:border-purple-500 focus:ring-purple-500 transition-all duration-200 bg-white/50 backdrop-blur-sm resize-none"
              rows={4}
            />
            <div className="absolute left-3 top-3 text-gray-400 group-focus-within:text-purple-500 transition-colors duration-200">
              {getFieldIcon(getControlItem)}
            </div>
          </div>
        )
        break

      default:
        element = (
          <div className="relative group">
            <Input
              id={getControlItem.name}
              name={getControlItem.name}
              placeholder={getControlItem.placeholder}
              type={getControlItem.type}
              value={currentControlItemValue}
              onChange={(event) =>
                setFormData({
                  ...formData,
                  [getControlItem.name]: event.target.value,
                })
              }
              className="pl-10 border-gray-300 focus:border-purple-500 focus:ring-purple-500 transition-all duration-200 bg-white/50 backdrop-blur-sm"
            />
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-purple-500 transition-colors duration-200">
              {getFieldIcon(getControlItem)}
            </div>
          </div>
        )
        break
    }

    return element
  }

  return (
    <div className="space-y-6">
      {formControls.map((controlItem, index) => (
        <div
          key={controlItem.name}
          className="space-y-3 animate-slide-up"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          {/* Enhanced Label with Icon and Type Badge */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Label
                htmlFor={controlItem.name}
                className="text-sm font-medium text-gray-700 flex items-center space-x-2"
              >
                <span>{controlItem.label}</span>
                {isRequired(controlItem) && <span className="text-red-500 text-xs">*</span>}
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <div  className="text-xs bg-gray-50 text-gray-600 border-gray-200">
                {getFieldType(controlItem)}
              </div>
            </div>
          </div>

          {/* Form Field */}
          <div className="relative">
            {renderComponentByType(controlItem)}

            {/* Field Enhancement Indicator */}
            {formData[controlItem.name] && (
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              </div>
            )}
          </div>

          {/* Helper Text */}
          {controlItem.placeholder && (
            <p className="text-xs text-gray-500 flex items-center space-x-1">
              <Sparkles className="w-3 h-3" />
              <span>
                {controlItem.componentType === "textarea"
                  ? "Provide detailed information to help students understand what they'll learn"
                  : controlItem.type === "email"
                    ? "We'll use this to send you important updates"
                    : controlItem.type === "password"
                      ? "Choose a strong password with at least 8 characters"
                      : controlItem.name === "pricing"
                        ? "Set a competitive price for your course"
                        : `Enter your ${controlItem.label.toLowerCase()}`}
              </span>
            </p>
          )}
        </div>
      ))}
    </div>
  )
}

export default FormControls
