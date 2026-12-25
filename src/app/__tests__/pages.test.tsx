import { fireEvent, renderWithProviders, screen } from "@/test-utils/render";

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
import { persian } from "@/services/api/fa";
import { hobbiesMock } from "@/services/api/mock/hobbies.mock";

describe("page views render with mock data", () => {
  it("Home hero", async () => {
    renderWithProviders(await HomeHero({ data: homeMock }));
    expect(screen.getByAltText("Portrait of Saeed Panahi")).toHaveAttribute(
      "src",
      "/assets/images/myself.webp"
    );
    expect(screen.getByText("Saeed")).toBeInTheDocument();
    expect(screen.getByText("Panahi")).toBeInTheDocument();
    expect(screen.getByText("Forward Development Engineering")).toBeInTheDocument();
    expect(screen.getByText("8+")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Articles on DEV" })).toHaveAttribute(
      "href",
      "https://dev.to/saeedpanahi"
    );
  });

  it("About", async () => {
    renderWithProviders(await AboutView({ data: aboutMock }));
    expect(screen.getByAltText("Portrait of Saeed Panahi")).toHaveAttribute(
      "src",
      "/assets/images/myself.webp"
    );
    expect(screen.getByRole("heading", { name: "About Me" })).toBeInTheDocument();
    expect(screen.getByText(aboutMock.availabilityStatus)).toBeInTheDocument();
    expect(screen.getByText(aboutMock.currentFocus[0].title)).toBeInTheDocument();
    const cv = screen.getByRole("link", { name: "Download CV" });
    expect(decodeURIComponent(cv.getAttribute("href")!)).toBe(
      "/assets/Saeed Panahi-CV-Software Engineer-version 6.4.2.pdf"
    );
    expect(cv).toHaveAttribute("download");
  });

  it("Skills", async () => {
    renderWithProviders(await SkillsView({ data: skillsMock }));
    expect(screen.getByRole("heading", { name: "Skills" })).toBeInTheDocument();
    expect(screen.getByText("Languages")).toBeInTheDocument();
    expect(screen.getByText("React")).toBeInTheDocument();
    expect(screen.getByText("React Forminate").closest("li")?.querySelector("img")).toHaveAttribute(
      "src",
      "/assets/logos/react-forminate-logo.webp"
    );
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
    expect(screen.getByText("Senior Software Developer / Flow Designer")).toBeInTheDocument();
    expect(screen.getByText("n8n")).toBeInTheDocument();
    expect(screen.getByText("Tecnotree Finland")).toBeInTheDocument();
  });

  it("Contact", async () => {
    renderWithProviders(await ContactView({ data: contactMock }));
    expect(screen.getByRole("heading", { name: "Contact" })).toBeInTheDocument();
    expect(screen.getByText("GitHub")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Articles on DEV/ })).toHaveAttribute(
      "href",
      "https://dev.to/saeedpanahi"
    );
    // ContactForm (client island) renders its submit button
    expect(screen.getByRole("button", { name: /send message/i })).toBeInTheDocument();
  });

  it("Projects", async () => {
    renderWithProviders(await ProjectsView({ data: projectsMock }));
    expect(screen.getByRole("heading", { name: "Projects" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Brands I’ve worked with" })).toBeInTheDocument();
    expect(
      screen.getByText("Form Builder").closest("article")?.querySelector("img")
    ).toHaveAttribute("src", "/assets/logos/react-forminate-logo.webp");
    for (const brand of projectsMock.trustedBy) {
      const website = screen.getByRole("link", { name: `${brand.name} ${brand.description}` });
      expect(website).toHaveAttribute("href", brand.href);
      expect(website.querySelector("img")).toHaveAttribute("src", brand.logo);
    }
    fireEvent.click(screen.getByRole("button", { name: "Pause brand animation" }));
    expect(screen.getByRole("button", { name: "Play brand animation" })).toBeInTheDocument();
    const list = screen.getByRole("button", { name: "List view" });
    fireEvent.click(list);
    expect(list).toHaveAttribute("aria-pressed", "true");
    for (const project of projectsMock.projects) {
      const link = screen.getByText(project.title).closest("a");
      if (project.href === "#") expect(link).toBeNull();
      else expect(link).toHaveAttribute("href", project.href);
    }
  });

  it("localizes brand descriptions and project details while retaining the same links", () => {
    renderWithProviders(<ProjectsView data={persian.projects} locale="fa" />);
    for (const { name, description, href } of persian.projects.trustedBy) {
      expect(description).toMatch(/[آ-ی]/);
      expect(screen.getByRole("link", { name: `${name} ${description}` })).toHaveAttribute(
        "href",
        href
      );
    }
    for (const project of persian.projects.projects) {
      expect(project.subtitle).toMatch(/[آ-ی]/);
      expect(screen.getByText(project.title)).toBeInTheDocument();
    }
  });

  it("README", async () => {
    renderWithProviders(await ReadmeView());
    expect(screen.getByText(/I'm Saeed Panahi/i)).toBeInTheDocument();
    expect(screen.getByText(/About Me/i)).toBeInTheDocument();
  });

  it("Passions / Hobbies", async () => {
    renderWithProviders(await HobbiesView({ data: hobbiesMock }));
    expect(screen.getByRole("heading", { name: "Passions" })).toBeInTheDocument();
    const { paintings } = hobbiesMock;
    const images = paintings.flatMap((painting) => painting.images);
    expect(new Set(images).size).toBe(15);
    for (const src of images) expect(src).toMatch(/^\/assets\/hobbies\/my-paintings\/.+\.webp$/);
    for (const [i, painting] of paintings.entries()) {
      expect(screen.getByRole("button", { name: painting.title })).toBeInTheDocument();
      expect(persian.hobbies.paintings[i].images).toEqual(painting.images);
      expect(persian.hobbies.paintings[i].title).toMatch(/[آ-ی]/);
    }
  });
});
