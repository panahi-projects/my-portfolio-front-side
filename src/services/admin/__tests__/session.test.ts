import { authenticated, signIn, signOut } from "../session";

const mockCookies = new Map<string, string>();
jest.mock("next/headers", () => ({
  cookies: async () => ({
    get: (name: string) => ({ value: mockCookies.get(name) }),
    set: (name: string, value: string) => mockCookies.set(name, value),
    delete: ({ name }: { name: string }) => mockCookies.delete(name),
  }),
}));

const previous = process.env.ADMIN_PASSWORD;

beforeEach(() => {
  jest.useFakeTimers();
  jest.advanceTimersByTime(61000);
  mockCookies.clear();
  process.env.ADMIN_PASSWORD = "temporary-test-passphrase";
});

afterEach(() => {
  jest.useRealTimers();
  if (previous === undefined) delete process.env.ADMIN_PASSWORD;
  else process.env.ADMIN_PASSWORD = previous;
});

it("fails closed without configuration and rejects forged or expired sessions", async () => {
  mockCookies.set("portfolio-admin", "fake");
  expect(await authenticated()).toBe(false);
  expect(await signIn(process.env.ADMIN_PASSWORD)).toBeNull();
  expect(await authenticated()).toBe(true);
  jest.advanceTimersByTime(8 * 60 * 60 * 1000);
  expect(await authenticated()).toBe(false);
  delete process.env.ADMIN_PASSWORD;
  expect(await signIn("anything")).toBe("disabled");
});

it("revokes the server session on logout and limits repeated guesses", async () => {
  expect(await signIn(process.env.ADMIN_PASSWORD)).toBeNull();
  const token = mockCookies.get("portfolio-admin")!;
  await signOut();
  mockCookies.set("portfolio-admin", token);
  expect(await authenticated()).toBe(false);
  for (let n = 0; n < 8; n++) expect(await signIn("wrong")).toBe("denied");
  expect(await signIn(process.env.ADMIN_PASSWORD)).toBe("limited");
  jest.advanceTimersByTime(61000);
  expect(await signIn(process.env.ADMIN_PASSWORD)).toBeNull();
});
