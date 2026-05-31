import { getHomeData } from "../home.service";
import { getAboutData } from "../about.service";
import { getSkillsData } from "../skills.service";
import { getExperienceData } from "../experience.service";
import { getContactData } from "../contact.service";

import { homeMock } from "../mock/home.mock";
import { aboutMock } from "../mock/about.mock";
import { skillsMock } from "../mock/skills.mock";
import { experienceMock } from "../mock/experience.mock";
import { contactMock } from "../mock/contact.mock";

const TS = { createdAt: "2026-01-01 00:00:00", updatedAt: "2026-01-01 00:00:00" };

// Flatten the skills mock the way the seed + API would expose it.
const skillRecords = (() => {
  let order = 0;
  return skillsMock.categories.flatMap((cat) =>
    cat.skills.map((s) => ({
      id: ++order,
      ...s,
      category: cat.name,
      sortOrder: order,
      ...TS,
    }))
  );
})();

const experienceRecords = experienceMock.experiences.map((e, i) => ({
  id: i + 1,
  ...e,
  sortOrder: i,
  ...TS,
}));

/** Return the API record(s) the seeded DB would produce for a given path. */
function dataForUrl(url: string): unknown {
  if (url.includes("/api/v1/profile")) return { id: 1, ...homeMock, ...TS };
  if (url.includes("/api/v1/about")) return { id: 1, ...aboutMock, ...TS };
  if (url.includes("/api/v1/contact")) return { id: 1, ...contactMock, ...TS };
  if (url.includes("/api/v1/skills")) return skillRecords;
  if (url.includes("/api/v1/experience")) return experienceRecords;
  throw new Error(`Unexpected fetch URL in test: ${url}`);
}

beforeEach(() => {
  global.fetch = jest.fn(async (input: RequestInfo | URL) => {
    const url = String(input);
    return {
      ok: true,
      status: 200,
      json: async () => ({ success: true, data: dataForUrl(url) }),
    } as Response;
  }) as unknown as typeof fetch;
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe("page API services (fetch + map)", () => {
  it("getHomeData maps the profile record to HomeData", async () => {
    const data = await getHomeData();
    expect(data).toEqual(homeMock);
    expect(data.name).toBe("Saeed");
    expect(data.stats.length).toBe(4);
  });

  it("getAboutData maps the about record to AboutData", async () => {
    const data = await getAboutData();
    expect(data).toEqual(aboutMock);
    expect(data.currentFocus.length).toBeGreaterThan(0);
  });

  it("getSkillsData regroups flat skill records into categories", async () => {
    const data = await getSkillsData();
    expect(data).toEqual(skillsMock);
    expect(data.categories[0].skills[0]).toHaveProperty("proficiency");
  });

  it("getExperienceData wraps experience records", async () => {
    const data = await getExperienceData();
    expect(data).toEqual(experienceMock);
    expect(data.experiences.some((e) => e.current)).toBe(true);
  });

  it("getContactData maps the contact record to ContactData", async () => {
    const data = await getContactData();
    expect(data).toEqual(contactMock);
    expect(data.email).toContain("@");
  });
});
