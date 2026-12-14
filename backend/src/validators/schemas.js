const { z } = require("zod");

const loginSchema = z
  .object({
    email: z.string().email("Valid email is required").optional(),
    password: z.string().min(6, "Password must be at least 6 characters").optional(),
    passcode: z.string().min(1, "Passcode cannot be empty").optional(),
  })
  .refine((data) => Boolean((data.email && data.password) || data.passcode), {
    message: "Provide email and password, or admin passcode.",
  });

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string().min(8, "New password must be at least 8 characters"),
});

const createAdminSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum(["super_admin", "admin"]).default("admin"),
});

const contactSchema = z.object({
  name: z.string().min(2, "Name is required").max(120),
  email: z.string().email("Valid email address is required"),
  phone: z.string().max(40).optional().default(""),
  company: z.string().max(120).optional().default(""),
  service: z.string().min(2, "Please select a service discipline").max(160),
  description: z.string().min(5, "Project description is required").max(4000),
});

const chatbotSchema = z.object({
  message: z.string().trim().min(1, "Message is required.").max(500, "Message must be 500 characters or fewer."),
  history: z
    .array(
      z.object({
        sender: z.enum(["user", "assistant"]),
        text: z.string(),
      })
    )
    .optional()
    .default([]),
});

const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
  name: z.string().max(120).optional().default(""),
  source: z.string().max(80).optional().default("website"),
});

const careerSchema = z.object({
  slug: z.string().max(160).optional(),
  title: z.string().min(2, "Job title is required").max(160),
  department: z.string().min(2, "Department is required").max(120),
  location: z.string().max(120).optional().default("Remote / Onsite"),
  workModes: z
    .array(z.enum(["Remote", "Onsite"]))
    .min(1, "Select at least one work mode")
    .optional()
    .default(["Remote", "Onsite"]),
  type: z.string().min(2, "Employment type is required").max(80),
  experience: z.string().max(120).optional().default("Freshers may apply"),
  salary: z.string().max(120).optional().default(""),
  openingsCount: z.union([z.number().int().positive(), z.string(), z.null()]).optional(),
  applicationDeadline: z.union([z.string(), z.null()]).optional(),
  summary: z.string().min(5, "Job summary is required").max(3000),
  responsibilities: z.union([z.array(z.string()), z.string()]).optional().default([]),
  requirements: z.union([z.array(z.string()), z.string()]).optional().default([]),
  preferredSkills: z.union([z.array(z.string()), z.string()]).optional().default([]),
  status: z.enum(["active", "draft", "closed"]).optional().default("active"),
});

const applicationUpdateSchema = z.object({
  status: z
    .enum([
      "Applied",
      "Under Review",
      "Shortlisted",
      "Interview Scheduled",
      "Interview Completed",
      "Selected",
      "Rejected",
      "Hired",
      "new",
      "reviewing",
      "shortlisted",
      "rejected",
      "hired",
    ])
    .optional(),
  adminNotes: z.string().max(4000).optional(),
  interviewSchedule: z
    .object({
      date: z.string().max(40).optional().default(""),
      time: z.string().max(40).optional().default(""),
      mode: z.string().max(60).optional().default(""),
      meetingLinkOrLocation: z.string().max(500).optional().default(""),
      notes: z.string().max(1500).optional().default(""),
    })
    .optional(),
});

module.exports = {
  loginSchema,
  changePasswordSchema,
  createAdminSchema,
  contactSchema,
  chatbotSchema,
  newsletterSchema,
  careerSchema,
  applicationUpdateSchema,
};
