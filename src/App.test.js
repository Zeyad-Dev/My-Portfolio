import { projectsData } from "./components/Data/projectsData";

test("every project has a real GitHub repo link", () => {
  expect(projectsData.length).toBeGreaterThan(0);
  projectsData.forEach((project) => {
    expect(project.repo).toMatch(/^https:\/\/github\.com\/Zeyad-Dev\/[\w.-]+$/);
    expect(project.tech.length).toBeGreaterThan(0);
    expect(project.description.length).toBeGreaterThan(20);
  });
});
