<img src="./src/assets/GovStarTextLogo.svg" width="100%" alt="Project logo" />

<br/><br/><br/>
GovStar Matching is a front application built with React, Typescript, Shadcn, Tailwindcss, & Vite to mock an complete user workflow that allows users to input a resume of many formats and generate a GovStar flavored resume that can be iterated/tweaked by addition _AI_ APIs. The response from these mocked APIs provide a match score as well as a breakdown of qualifications for technical, non-technically, and domain level experience. The APIs would also return a detailed summary explaining the highlighted work experience and accomplishments of the candidate. Finally the response would have a list of skills defined by the user or defined by the job description. Each skill has four fields: name, experience (how many years the candidate has with this skill), desired (how many years of expereince the job posting is looking for), and value, which would be a weighted score to show how much value this candidate would bring to the table with that skillset relative to the job.

This was designed in mind for a HR/C-Suite level user to have a workflow that allows them to navigate across different positions and candiates for each position easily. There are some base level meterics at the project level to give the user a sense of how well they are matching for that particular role.

## Installation

To run GovStar Matching locally you'll need to run the React UI by first installing the dependencies with
[pnpm](https://pnpm.io/installation).

## Running Dev UI

```bash
cd govstar
pnpm install
pnpm run dev
```

[Vite Dev UI](http://localhost:3000/)

## Assumptions & Future Work

- First and foremost, the AI API service needs to exist
- Migrate the PDF creation to the API so we don't have to rely on canvas painting
- Add a DB to store to save Positions and update the id to be true uuids (was kept incremental for testing/reloading purposes)
- Virtualized List/Grid the home page in preparation for a long list of Positions
  - The nav bar will also need to virtualzied/summarized with a long list of postings. Summarizing may be more useful if we add a timestamp to
    candidate creations/updates so that we can sort by recentcy to just show the X most recent candidates in the sidebar dropdowns. Likewise this could be based off their match score and the sidebar would show the top X candidates
- Fix the fuzzyFilter for deeply nested objects. It does not seem to get proper hits unless you're searching for the first few words in the json field (about, responsibilites, requirements)
- Add more features to the AI Chat
  - Actually call the API to return an update resume JSON each message
  - Add UI ability to load previous resumes
    - Candiate resume history could get expensive in storage so this may not be ideal.
- Add upload Position from file AI capability

# Screenshots

## Home Page

<img src="https://i.imgur.com/9q2anhV.png" width="100%" alt="Project logo" />

## Create Position

<img src="https://i.imgur.com/MKyohte.png" width="100%" alt="Project logo" />

## New Candidate

<img src="https://i.imgur.com/z88Rg7t.png" width="100%" alt="Project logo" />

## Position Page

<img src="https://i.imgur.com/EVrNCFF.png" width="100%" alt="Project logo" />

## Candidate Page

<img src="https://i.imgur.com/vj80CCj.png" width="100%" alt="Project logo" />
