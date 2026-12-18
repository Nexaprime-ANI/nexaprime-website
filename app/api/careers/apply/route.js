import { NextResponse } from "next/server";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { prisma } from "@/lib/prisma";

const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_COVER_EXTS = [".pdf", ".doc", ".docx", ".txt"];

export async function POST(request) {
  try {
    const formData = await request.formData();

    const fullName = String(formData.get("fullName") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const mobile = String(formData.get("mobile") || "").trim();
    const city = String(formData.get("city") || "").trim();
    const country = String(formData.get("country") || "").trim();
    const state = String(formData.get("state") || "").trim();
    const linkedinUrl = String(formData.get("linkedinUrl") || "").trim();
    const portfolioUrl = String(formData.get("portfolioUrl") || "").trim();

    const applicationType = String(formData.get("applicationType") || "").trim();
    const department = String(formData.get("department") || "").trim();
    const applyingFor = String(formData.get("applyingFor") || "").trim();
    const employmentType = String(formData.get("employmentType") || "").trim();
    const experienceLevel = String(formData.get("experienceLevel") || "").trim();
    const currentStatus = String(formData.get("currentStatus") || "").trim();
    const workMode = String(formData.get("workMode") || "").trim();
    const expectedJoiningDate = String(formData.get("expectedJoiningDate") || "").trim();

    const highestQualification = String(formData.get("highestQualification") || "").trim();
    const degreeName = String(formData.get("degreeName") || "").trim();
    const specialization = String(formData.get("specialization") || "").trim();
    const college = String(formData.get("college") || "").trim();
    const passingYear = String(formData.get("passingYear") || "").trim();

    const noticePeriod = String(formData.get("noticePeriod") || "").trim();
    const currentCompany = String(formData.get("currentCompany") || "").trim();
    const currentJobTitle = String(formData.get("currentJobTitle") || "").trim();
    const expectedCtc = String(formData.get("expectedCtc") || "").trim();
    const skillsRaw = String(formData.get("skills") || "").trim();
    const projectExperience = String(formData.get("projectExperience") || "").trim();
    const referralSource = String(formData.get("referralSource") || "").trim();

    const coverLetterMode = String(formData.get("coverLetterMode") || "text").trim();
    const coverLetterText = String(formData.get("coverLetterText") || "").trim();

    const consentAccepted = formData.get("consentAccepted") === "true";

    const resumeFile = formData.get("resume");
    const coverLetterFile = formData.get("coverLetterFile");

    if (!fullName || fullName.length < 2) {
      return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (!mobile || mobile.length < 7) {
      return NextResponse.json({ error: "Please enter a valid mobile number." }, { status: 400 });
    }
    if (!city || !country || !state) {
      return NextResponse.json({ error: "Please complete your city, country, and state." }, { status: 400 });
    }
    if (!applicationType || !department || !applyingFor || !employmentType || !experienceLevel || !currentStatus) {
      return NextResponse.json({ error: "Please complete all required fields in Application Information." }, { status: 400 });
    }
    if (!highestQualification || !college || !passingYear) {
      return NextResponse.json({ error: "Please complete all required fields in Educational Information." }, { status: 400 });
    }

    let parsedSkills = [];
    try {
      parsedSkills = JSON.parse(skillsRaw || "[]");
    } catch {
      parsedSkills = [];
    }
    if (!Array.isArray(parsedSkills) || parsedSkills.length === 0) {
      return NextResponse.json({ error: "Please add at least one key technical skill." }, { status: 400 });
    }

    if (!resumeFile || typeof resumeFile === "string") {
      return NextResponse.json({ error: "Please upload your resume in PDF format." }, { status: 400 });
    }

    const fileName = (resumeFile.name || "").toLowerCase();
    if (!fileName.endsWith(".pdf") && resumeFile.type !== "application/pdf") {
      return NextResponse.json({ error: "Resume must be a PDF file." }, { status: 400 });
    }
    if (resumeFile.size > MAX_FILE_BYTES) {
      return NextResponse.json({ error: "Resume file size must not exceed 5 MB." }, { status: 400 });
    }

    if (coverLetterFile && typeof coverLetterFile !== "string" && coverLetterFile.size > 0) {
      const coverName = (coverLetterFile.name || "").toLowerCase();
      if (!ALLOWED_COVER_EXTS.some((ext) => coverName.endsWith(ext))) {
        return NextResponse.json(
          { error: "Cover letter file must be PDF, DOC, DOCX, or TXT." },
          { status: 400 }
        );
      }
      if (coverLetterFile.size > MAX_FILE_BYTES) {
        return NextResponse.json(
          { error: "Cover letter file size must not exceed 5 MB." },
          { status: 400 }
        );
      }
    }

    if (!consentAccepted) {
      return NextResponse.json(
        { error: "Please accept the declaration and consent checkbox to submit your application." },
        { status: 400 }
      );
    }

    const webhookUrl = process.env.N8N_WEBHOOK_URL;
    if (!webhookUrl) {
      return NextResponse.json(
        { error: "Recruitment webhook is not configured." },
        { status: 500 }
      );
    }

    const webhookForm = new FormData();
    webhookForm.append("full_name", fullName);
    webhookForm.append("email", email);
    webhookForm.append("phone", mobile);
    webhookForm.append("location", city);
    webhookForm.append("country", country);
    webhookForm.append("state", state);
    webhookForm.append("linkedin_url", linkedinUrl);
    webhookForm.append("portfolio_url", portfolioUrl);

    webhookForm.append("application_type", applicationType);
    webhookForm.append("department", department);
    webhookForm.append("position", applyingFor);
    webhookForm.append("employment_type", employmentType);
    webhookForm.append("experience_level", experienceLevel);
    webhookForm.append("current_status", currentStatus);
    webhookForm.append("work_mode", workMode);
    webhookForm.append("expected_joining_date", expectedJoiningDate);

    webhookForm.append("qualification", highestQualification);
    webhookForm.append("degree_name", degreeName);
    webhookForm.append("specialization", specialization);
    webhookForm.append("college", college);
    webhookForm.append("passing_year", passingYear);

    webhookForm.append("notice_period", noticePeriod);
    webhookForm.append("current_company", currentCompany);
    webhookForm.append("current_job_title", currentJobTitle);
    webhookForm.append("expected_ctc", expectedCtc);
    webhookForm.append("skills", parsedSkills.join(", "));
    webhookForm.append("project_experience", projectExperience);
    webhookForm.append("referral_source", referralSource);

    webhookForm.append("cover_letter_mode", coverLetterMode);
    webhookForm.append("cover_letter_text", coverLetterText);

    webhookForm.append("consent", "true");
    webhookForm.append("submitted_at", new Date().toISOString());

    webhookForm.append("resume", resumeFile, resumeFile.name || "resume.pdf");
    if (coverLetterFile && typeof coverLetterFile !== "string" && coverLetterFile.size > 0) {
      webhookForm.append(
        "cover_letter_file",
        coverLetterFile,
        coverLetterFile.name || "cover-letter"
      );
    }

    const webhookRes = await fetch(webhookUrl, {
      method: "POST",
      body: webhookForm,
    });

    const rawText = await webhookRes.text();
    let webhookData = null;
    try {
      webhookData = JSON.parse(rawText);
    } catch {
      webhookData = null;
    }

    if (!webhookRes.ok) {
      const detail =
        Array.isArray(webhookData?.errors) && webhookData.errors.length > 0
          ? webhookData.errors.join(", ")
          : webhookData?.message || "Unable to forward your application right now.";
      return NextResponse.json(
        { error: detail },
        { status: webhookRes.status >= 400 && webhookRes.status < 500 ? webhookRes.status : 502 }
      );
    }

    const appIdNote = webhookData?.application_id
      ? ` Reference ID: ${webhookData.application_id}.`
      : "";

    let savedResumeName = "";
    try {
      const resumeDir = path.join(process.cwd(), "uploads", "resumes");
      await mkdir(resumeDir, { recursive: true });
      const safeName = (resumeFile.name || "resume.pdf")
        .toLowerCase()
        .replace(/[^a-z0-9.-]+/g, "-");
      savedResumeName = `${Date.now()}-${safeName}`;
      const buffer = Buffer.from(await resumeFile.arrayBuffer());
      await writeFile(path.join(resumeDir, savedResumeName), buffer);
    } catch {
      savedResumeName = "";
    }

    try {
      await prisma.candidateApplication.create({
        data: {
          applicationId: webhookData?.application_id || "",
          fullName,
          email,
          mobile,
          location: city,
          country,
          state,
          linkedinUrl,
          portfolioUrl,
          applicationType,
          department,
          applyingFor,
          employmentType,
          experienceLevel,
          currentStatus,
          workMode,
          expectedJoiningDate,
          highestQualification,
          degreeName,
          specialization,
          college,
          passingYear,
          noticePeriod,
          currentCompany,
          currentJobTitle,
          expectedCtc,
          skills: parsedSkills,
          projectExperience,
          referralSource,
          coverLetterMode,
          coverLetterText,
          resumeFileName: resumeFile.name || "resume.pdf",
          resumePath: savedResumeName,
          status: "New",
          notes: "",
        },
      });
    } catch {
      // Graceful fallback if MySQL is not connected yet
    }

    return NextResponse.json(
      {
        ok: true,
        applicationId: webhookData?.application_id || null,
        message: `${webhookData?.message || "Application received successfully."}${appIdNote}`,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process your application right now. Please try again." },
      { status: 400 }
    );
  }
}
