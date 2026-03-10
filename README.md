<img src="./src/assets/WalleyeLogoFull.svg" width="100%" alt="Project logo" />

<br/><br/><br/>

## Quantic

A <i>Secure SIgnal Reasearch & Managment Platform</i> for Quantitative Teams.

## Installation

To run Quantic locally you'll need to run the React UI by first installing the dependencies with
[pnpm](https://pnpm.io/installation).

```bash
cd quantic
pnpm install
pnpm run dev
```

Access the applicaiton http://localhost:3000/

## Overview

Quantic is a secure, team-based application designed to help quantitative researchers create, iterate on, manage, and govern trading signals.

The platform provides:

- Structured signal creation workflows
- Versioned transformation pipelines
- Dataset visualization and governance
- Role-based permissions and access control

The application is designed to support the full lifecycle of a signal, from hypothesis to production, while maintaining strong data security and data governance.

## User Questions

> <h2> Q: What is a "signal" to you?</h2>
> <b>Purpose: </b> The purpose of starting off with a softball is not to understand what a signal actually is, rather its to understand the terminology they use to help build a mental model of the way they see the problem space.  Any user you ask this question to would be considered an expert with regards to signals, but every single one of these users would answer this question in their own way.  What is also important is to note all the sub topics speak on when describing their general workflows with signals.   
> <br>
> <b>Assumptions: A signal is more than just a number, it is a story.  A signal is meaningless if you are unable to understand where it came from and why it is producing the value it is. Datasets, Transformations, and other signals are what make a signal.  Using the cooking analogy, a dataset is the raw ingrediants, while the transformations is the mixing and baking, where a signal is the finished cake.</b>

> <h2> Q: What type of data transformations do you do on datasets? Are they done sequentially or concurrenlty?</h2>
> <b>Assumptions:</b> User feedback lead to defining the core transformations for our system being Rolling z-score, Volatitlity scaling, and Rolling STD

> <h2> Q: When would you combine two or more signals together?</h2>
> <b>Assumptions:</b> A single Signal is weak predictor.  But many weak predictors come together to build a strong one.  Understand both the input and output of a signal is imperative to users.  A signals journey can start independently, meaning when users are stringing together multiple signals, each "input signal" only has an output, meaning that when you use a signal within a signal, you do not need to manage the inner signals inputs, that is already handled by itself.

> <h2> Q: What parts of the signal lifecyle need independent access control? This would include a breakdown of signal, transformation, and dataset managment. </h2>
> <b>Assumptions:</b> Signal managament is much more complex than the others because a signals include Datasets and Transfromations, but the reverse can not be said.

> <h2> Q: How important is Version Control to you and walk me through an example of when you would use it</h2>
> <b>Assumptions:</b>  Version Control becomes increasingly more important as team grows.  Each version of signal can have a unique author.

## User Workflows

> Researcher creates Signal A (Draft, team-only) using Dataset 1.
> <img src="./src/assets/screenshots/createSignalPage.png" width="100%" />

> Researcher iterates: updates the ouputput schema to add a `risk` field.
> <img src="./src/assets/screenshots/editOutputSchema.png" width="100%" />

> Researcher iterates: v1 → v5 and creates `sig-2` from `Core`.
> <img src="./src/assets/screenshots/signalWorkflow.png" width="100%" />

> Researcher promotes Signal 4 to Candidate (manager notified & shown in Signals Table).
> <img src="./src/assets/screenshots/signalsPage.png" width="100%" />

> Manager approves Signal B as Approved and optionally Trading. This updates the signal and adds to its Lineage History.
> <img src="./src/assets/screenshots/signalLineage.png" width="100%" />

> Another team requests access; researcher can’t grant it → submits share request.
> <img src="./src/assets/screenshots/singalAccessManagment.png" width="100%" />

> Manager nominates Core as Golden; exec approves. Everyone can now iterate from the Golden version and view its overview metrics.
> <img src="./src/assets/screenshots/signalPage.png" width="100%" />

> Executives and Manages are notified of all actions through their personalized dashboard
> <img src="./src/assets/screenshots/mockDashboard.png" width="100%" />

## Technical Implementation

Full Metric Schema interface can be found at `src/signals/signals.ts`. For an API spec, the data APIs needed to fetch this data would only need the `signalId` and at a high level would need to return the following data structure to represent a Signal

```typescript
export interface ISignal {
  id: string;
  version: number;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
  author: IUser;
  status: SignalStatus;
  metrics: SignalMetrics;
  isGolden: boolean;
}
```

Additionally signal history can be done one of two ways. Either append the full Signal lineage to the the signal object shown above, which could potentially result in massive API responses. Or each version of the signal would get it's own record in the DB, this would allow the API to simply fetch all signals with the same `id` and we can add checks to ensure that each verion number is unique and no two signals are identical.

A signal would also need to have it's access persmissions assocaiated with it. As a first pass, access can done simply through Org/Team roles, but there may by a requirement later onto expand this to a more complex persmissions tree as shown in the screenshot below.

## Retrospective

During my initial exploration I found it very imporant to start by mocking out the Signal Workflow Editor so that I could gain a better understanding of how all the inputs and outputs at each step of the signal process tie together. Signal generation can either be extremely simple or infinitely complex, so building a sandbox enviroment that puts the power in the users hands to build these signals as they see fit is imperative. That being said, for the purpose of this design case study I certainly spent too much time making this functional and not enough time mocking out other edge cases and features. There are certainly pros and cons to this.

> Pros: By doing depth first, not breadth, I gained a far greater understand of what signal generation and their resulting values actually means. I had a heavy design inspiration from Apache Nifi. This was a tool we used to use at a previous job where our product was the data platform for an JADC2 entity resolution project. When I was on-site for this project, I saw first hand the impact Data Analysts had when they got their hands dirty and built their own transformers using Nifi. Being able to have full data goverance of the entire workflow builds signficant trust in the users and they system. By more imporantly, when you give the users the ability to peak inside the black box, they are able to start finding issues or exploits or even additional information that was never previously being exposed.

> Cons: I would have liked to explore more User Centric Workflows. Due to my limited availabilty to work on this, I did opt for focusing on the more "global" workflow that all users would share. But I am certain there are a lot of great findings that will come when placing yourself through the lens of a single user. There's a strong possibility some of the design decsions made here heavily favor the researcher, and prevent executives from understanding the workflow at a higher level. I also would have enjoyed putting a little more time into conditional rendering based on user roles. Conceptual that's not a hard topic to implement and/or design, but I would be interested to see what issues will arise when building off of existing signals, and then their permision lists changes.

## Major Future Work Items:

- Add a meaningful Dashboard page that caters to the Executives
  - The Dashboard could also be User Centric and customizible through user settings. This would be an area I would to get to user testing, understand for each role what are the repetitive/teadious tasks they commonly do and aim to solve for that through a streamlined dashboard experience.
    - For example the Researcher home would focus more on active work, a team feed that highlights when new signals are being worked on/approved and alerts for when signals error due to schema mismatches. The Mangager Home screen would primarily be used to monitor team productivey and quality. This would include features like team metric snapshots, top signals tables, and an approval queue. And lastly for the executive home it would focus heavily on risk managment, signal health monitors, team comparisions, and an overall org view.
- Add ability for Manangers/Executes to convert from ranking signals to returning forecasts.
  - This would the have more data visualization opportunites similar to what I'm currently working on at Acadian. This would include visualizations for expected returns, risk models, & transactions costs. Having cross sectional heatmap visualizations would allow users to not only see "who is better" but also "by how much".
- Add ability to test signals by triggering predictive simulations. It would the be useful to had side by side comparisions of key signal metrics ran against history data and preditive data to hopefully find trends.
  - This is an area I would like to ask around and see what other tools are currently being used around the firm for predictive modeling. If a feature like this proves to be significantly valuable, that could heavily influence all future design. Objectives change constantly, it is easy to get pigeonholed into a design that lead to significant tech debt.
- More work with Signal Status
  - I mocked out different status states (Draft, Candidate, Approved, Production, Deprecated, Error) which would act as the Signal Lifecyle. I didn't get around to visualizing this anywhere other than the main Signal table. Ideally this would be a Manager and/or Exec specific task to promote signal status. I would like to take more design inspiration from Git and Jira, by treating signals like branches and tickets it would allow "most" users to work in a familiar enviroment.
- More work on exposing all metrics we are getting from signals. From inital user feedback, the key metric I made to assumption to viusalize was the mean information coefficient. My typescript interfaces found in `src/signals/signals.ts` mock out a lot more potential insights. I personally believe having more data than you are capable of visualizing is a good problem to have. The opposite can be detrimental, because design patterns almost always tend to go in the wrong direction when the full scope of what is possible is not compleletly understood.
- Properly implment data storage and saving new signals
  - Editing a signal will bump its version, where as duplicating a signal would be like a `git fork`. Having the ability to either edit or duplicate a selected signal from the Signal Table action menu would be a nice feature as well.
- Implment more visualzation and understand around data transformations. I would be fun to allow custom transformations as well, possibly written in the users language of choice.
- Update the query params in to allow for easier data sharing across team members.
- Add a visual tree hiearchy of the permsisions for each signal
- Add an optional `parent` or `related` field to signals that show all the connected signals it uses. Ideally you would want to build a fully connection network of signals that let you continuously drill into new signals until your reach your golden signal (unless golden signals can have signals as well, I was quite sure about that. I made the assumption that golden signals were "base" signals used as the building blocks)

# Round 2 Updates

The focus of the second round of updates was:

- Add the manager view to help managers understand the state of all information sharing related to their team and the health of signals within their team
- Propose the workflow for signal sharing more formally. At what stage can a researcher's teammates access a signal that the researcher produced? And how is that signal shared with other teams?

### Manager Dashboard

<img src="./src/assets/screenshots/managerDashboard.png" width="100%" />

#### Features

- Status Banner Timeline
  - Visualizes the number of signals in each stage of a Signal Lifecycle (Mocked numbers)
- Signal Sharing Metrics
  - Tracks Intrateam signal sharing (# of time signals are shared between team members)
  - Tracks External Team outbound and inbound signal sharing (# of signals exposed to other teams and # of external team signals being used by current team)
  - Each metric also shows the weekly trend
- Action Required Panel
  - Quick action menu panel for managers to quickly approve/reject requests they are in charge for. These request types include:
    - Candidate Approvals
    - Dataset Access Request
    - Individual Signal View Access
    - Ability to Share Signal with External Team
    - Ability to use an External Team's Signal in Signal Generation
  - Not Shown
    - Clicking on Request Item would open a new page that provides a more detailed explaination of the request. Ex: For Candidate Approvals it would like the current Draft Signal with proper view access. Similarly for Dataset or Signal View access it would like to a detailed page and description of why the team member needs access to the resource.
- Team Signal Activity Monitor
  - Table View of all Team Signals grouped by team memebers
  - Shows which signals are currenlty being worked up and recently updated by team members
  - Shows the current state of each signal
  - Shows the overall health score for each Signal

# Health Score

<img src="./src/assets/screenshots/healthScoreTooltip.png" width="100%" />

The Health Score is a calculated weighted value by the 4 main pillars of a Signal. This value gives the Manager a quick understanding of general health of Signal and allows them to take action when health scores break certain thresholds.

## Predictive Stability (35%)

```
Rolling IC stability
IC t-stat
% positive periods
IC drift
```

Example sub-score:

```
PredictiveScore = f(tStat, rollingICVol, percentPositive)
```

## Data Integrity (25%)

```
Coverage ratio
Coverage stability
Dataset freshness
PIT compliance
```

## Implementation Quality (25%)

```
Turnover level
Net vs gross Sharpe
Capacity
Liquidity concentration
```

## Operational Reliability (15%)

```
Run success rate
Dependency stability
Recent failures
Version drift
```

# Signal Sharing

Signal Sharing is directly both the status of the Signal and the Role of user. The default Signal Sharing Life Cycle can be defined as the following

## Draft

Draft Signals are Private to Author by Default. Manually add team members to collaborate.

## Candidate

Candidate Signals are viewable by all team members and ready for review.

## Approved

Approved Signals are ready for production and can be used in research and analysis. Manually allow sharing with other teams or the entire organization.

## Production

Production Signals are actively used and visible to all teams within the organization. Manually request access to use external team signals in your research and analysis.

<i>This information is shared with the users on the Signal Access Tab.</i><br>
<b>Note that each status has a different number of members which highlights the status differing levels of availibility</b>

<img src="./src/assets/screenshots/draftStatus.png" width="100%" />
<img src="./src/assets/screenshots/candidateStatus.png" width="100%" />
<img src="./src/assets/screenshots/approvedStatus.png" width="100%" />
<img src="./src/assets/screenshots/productionStatus.png" width="100%" />

When a user does not have access to a signal they will be presented with the following screen
<img src="./src/assets/screenshots/noAccess.png" width="100%" />

When a team member is manually added view access to a signal they will receive a notification of this action. Similarly all Managers would recieve this notification as they need to be aware of all signal sharing. All external team signal sharing would also be given notifications to the Managers to allow access.
<img src="./src/assets/screenshots/notification.png" width="100%" />
