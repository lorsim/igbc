import { z } from "zod";

export const createAssessmentSchema = z.object({
  name: z.string().min(1),
  certificationLevel: z.enum(["Certified", "Silver", "Gold", "Platinum"]),
  selections: z.array(
    z.object({
      creditId: z.string(),
      bucket: z.enum(["YES", "MAYBE", "NO"]),
      notes: z.string().optional(),
    })
  ),
});
