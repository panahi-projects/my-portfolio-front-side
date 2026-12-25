import { renderWithProviders, screen } from "@/test-utils/render";

import { HomeHero } from "@/features/home/components/HomeHero";
import { AboutView } from "@/features/about/components/AboutView";
import { SkillsView } from "@/features/skills/components/SkillsView";
import { ExperienceView } from "@/features/experience/components/ExperienceView";
import { ContactView } from "@/features/contact/components/ContactView";
import { ProjectsView } from "@/features/projects/components/ProjectsView";
import { ReadmeView } from "@/features/readme/components/ReadmeView";
import { HobbiesView } from "@/features/hobbies/components/HobbiesView";

import { homeMock } from "@/services/api/mock/home.mock";
import { aboutMock } from "@/services/api/mock/about.mock";
import { skillsMock } from "@/services/api/mock/skills.mock";
import { experienceMock } from "@/services/api/mock/experience.mock";
import { contactMock } from "@/services/api/mock/contact.mock";
import { projectsMock } from "@/services/api/mock/projects.mock";
import { hobbiesMock } from "@/services/api/mock/hobbies.mock";

describe("page views render with mock data", () => {
  it("Home hero", async () => {
    renderWithProviders(await HomeHero({ data: homeMock }));
    expect(screen.getByText("Saeed")).toBeInTheDocument();
    expect(screen.getByText("Panahi")).toBeInTheDocument();
    expect(screen.getByText("Forward Development Engineering")).toBeInTheDocument();
    expect(screen.getByText("7+")).toBeInTheDocument();
  });

  it("About", async () => {
    renderWithProviders(await AboutView({ data: aboutMock }));
    expect(screen.getByRole("heading", { name: "About Me" })).toBeInTheDocument();
    expect(screen.getByText(aboutMock.availabilityStatus)).toBeInTheDocument();
    expect(screen.getByText(aboutMock.currentFocus[0].title)).toBeInTheDocument();
  });

  it("Skills", async () => {
    renderWithProviders(await SkillsView({ data: skillsMock }));
    expect(screen.getByRole("heading", { name: "Skills" })).toBeInTheDocument();
    expect(screen.getByText("Languages")).toBeInTheDocument();
    expect(screen.getByText("React")).toBeInTheDocument();
    for (const name of ["Python", "FastAPI", "Nest.js"]) {
      expect(screen.getByText(name)).toBeInTheDocument();
    }
    expect(screen.queryByRole("progressbar")).not.toBeInTheDocument();
    expect(screen.queryByText(/\d+%/)).not.toBeInTheDocument();
  });

  it("Experience", async () => {
    renderWithProviders(await ExperienceView({ data: experienceMock }));
    expect(screen.getByRole("heading", { name: "Experience" })).toBeInTheDocument();
    expect(screen.getAllByText(/Balinex/).length).toBeGreaterThan(0);
    expect(screen.getAllByText("Next.js").length).toBeGreaterThan(0);
  });

  it("Contact", async () => {
    renderWithProviders(await ContactView({ data: contactMock }));
    expect(screen.getByRole("heading", { name: "Contact" })).toBeInTheDocument();
    expect(screen.getByText("GitHub")).toBeInTheDocument();
    // ContactForm (client island) renders its submit button
    expect(screen.getByRole("button", { name: /send_message/i })).toBeInTheDocument();
  });

  it("Projects", async () => {
    renderWithProviders(await ProjectsView({ data: projectsMock }));
    expect(screen.getByRole("heading", { name: "Projects" })).toBeInTheDocument();
    expect(screen.getByText("Those who trusted me!")).toBeInTheDocument();
    expect(screen.getByText(projectsMock.projects[0].title)).toBeInTheDocument();
  });

  it("README", async () => {
    renderWithProviders(await ReadmeView());
    expect(screen.getByText(/I'm Saeed Panahi/i)).toBeInTheDocument();
    expect(screen.getByText(/About Me/i)).toBeInTheDocument();
  });

  it("Passions / Hobbies", async () => {
    renderWithProviders(await HobbiesView({ data: hobbiesMock }));
    expect(screen.getByRole("heading", { name: "Passions" })).toBeInTheDocument();
    expect(screen.getByText(hobbiesMock.paintings[0].title)).toBeInTheDocument();
  });
});
