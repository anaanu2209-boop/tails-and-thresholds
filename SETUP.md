# Tail decisions · A guided experiment

**A line produces one defective item in a batch of twenty. Three ways of approximating uncertainty look reasonable on a graph. One sends the batch for review and the others let it pass. Which number caused the split?**

The inspector cares about the chance that the underlying defect rate exceeds a limit. That is the area under a curve beyond a boundary. A small change in the curve near that boundary can change an action even when its center barely moves.

## Get it running

For [guided agent setup](#agent-instructions), open the repository locally and send **`setup`** in chat. You can also use the terminal instructions below.

1. Install [Docker Desktop](https://docs.docker.com/get-docker/) for macOS, Windows or Linux if needed. Open it and wait for the engine to start. A local Linux Docker Engine with the [Compose plugin](https://docs.docker.com/compose/install/) also works. Use Linux containers. Check `docker info` and `docker compose version`. In an agent session, reply **Docker is ready** when prompted.
2. In a terminal at the root of this clone, run `python3 tools/setup.py` with Python 3.9 or newer. On Windows use `py -3 tools/setup.py`. The helper uses the standard library. The first Docker build needs network access to fetch the base image and packages. The study data are already here.
3. Open [the working experiment](http://127.0.0.1:8774/tails/poc) on the machine running Docker. The helper prints the active links. It checks the service, eight routes, browser assets, in-container unit tests and 3 numerical or categorical examples. The checks verify reproducibility of this snapshot. They cannot validate the scientific hypothesis.

**Docker-only route.** If host Python is unavailable, check that Docker uses a local context and port 8774 is free. Run these commands from this repository. The [Compose startup command](https://docs.docker.com/reference/cli/docker/compose/up/) waits for the health check.

```sh
docker compose up --build -d --wait
docker compose exec -T app python -m unittest -v
```

Confirm [health](http://127.0.0.1:8774/health) returns `{"ok":true}`, inspect the [default JSON](http://127.0.0.1:8774/api/tails) and run the comparisons below in your browser. Use `docker compose down` in this folder to stop this default instance.

## Your first experiment

Each heading opens a reproducible configuration. Predict the change before following the next link. Values below describe the bundled pilot. If your results differ, record the commit and settings before drawing a conclusion.

### 1. [Review at 70 percent](http://127.0.0.1:8774/tails/poc)

Keep **1 / 20**, a **5%** rate limit and **70%** review gate. Read the top row. The numerical reference puts 67.27% of probability above the limit. Ideal mean field gives 76.84% and ideal full rank gives 65.55%. Only mean field calls for review. Switch to **Exceedance vs count** and inspect count one.

### 2. [Raise the decision gate](http://127.0.0.1:8774/tails/poc?gate=80)

Change **Review if ≥** to **80%**. None of the three rules calls for review at this count. Their posterior probabilities did not move. Which engineering choice changed?

### 3. [Raise the defect rate limit](http://127.0.0.1:8774/tails/poc?cut=10)

Reset, then set **Rate limit** to **10%**. The reference probability drops to 30.92%. You have changed the event whose probability is being measured. Compare this with moving the gate in the preceding step.

### Make the comparison reproducible

Use **View** to change the chart and the slider to inspect one position at a time. **Download results** saves JSON with parameters. **Export rows · CSV** saves the tabular observations for that run. Save the two results separately. Copy the experiment URL to preserve the analysis settings, then choose **Reset**. Local links work on a machine running this project at the specified port.

## Under the hood

### Distinguish the three percentages

The rate limit defines the event. The review gate specifies how much posterior probability justifies action. The true A rate weights hypothetical repetitions of the experiment. Vary that last control and watch the disagreement frequency change while the posterior at the observed count remains fixed.

Two synthetic groups each have 20 observations. Group B stays at 10 events. With predictors −1 and +1 and independent normal priors of variance two on intercept and slope, the two log odds have independent normal priors of variance four. For group A, the log posterior up to a constant is kη − 20 log(1 + exp η) − η²/8. This permits a numerical reference using one-dimensional quadrature.

### Measure the cost of a shortcut

Mean field in intercept–slope coordinates forces the two log odds to share a variance. A full covariance can relax that restriction, though a Gaussian still lacks skewness. The ideal comparisons use numerical optimization. The fitted variational and No-U-Turn Sampler (NUTS) rows have their own finite-compute errors.

For each possible A count, flag whether the two actions differ and weight the flag by its binomial mass. Under the defaults, the mean-field disagreement frequency is 37.74%, conditional on fixed B. This is a property of the constructed experiment. No real inspection costs or acceptable risk thresholds were established.

### Follow a setting through the code

The controls in [public/app.js](public/app.js) call [server.py](server.py) with a limited set of parameters. [lab.py](lab.py) validates the choices, computes the response and returns data for the dashboard. `bayes/oracle.py` constructs the reference and Gaussian optima. `bayes/fit.py` supplies saved PyMC comparisons. `tails` in `lab.py` compares each exceedance probability with `gate/100` and sums disagreement weights. Change VI seed to see fitted estimates move separately from the ideal rules.

Read the [data notes](data/README.md), [analysis tests](test_project.py) and [replication instructions](README.md#reproduce-the-analysis) before changing the study. For a small first contribution, make a test that predicts one of the comparisons above before adding a new scenario. Keep the shipped data intact and rerun the tests. Use a separate copy for any offline regeneration.

## What would change the conclusion?

For an MSc, design a rule that escalates uncertain cases to a more accurate calculation. Test it on held-out rates, batch sizes and priors. The proposed target is to halve reference disagreements while escalating no more than a quarter of cases. Missing either target is informative. A PhD could model unequal costs of false alarms and missed defects and test how reparameterization changes the need for escalation.

## Read the evidence

- **T1** · Katsevich & Rigollet · arXiv. [On the Approximation Accuracy of Gaussian Variational Inference](https://arxiv.org/abs/2301.02168). Gaussian approximation theory, not a guarantee for threshold decisions.
- **T2** · Durante, Pozza & Szabó · arXiv. [Skewed Bernstein–von Mises theorem and skew-modal approximations](https://arxiv.org/abs/2301.03038). Skew-aware alternative to benchmark.
- **T3** · Yao et al. · ICML 2018. [Yes, but Did It Work? Evaluating Variational Inference](https://proceedings.mlr.press/v80/yao18a.html). Diagnostic alternatives to inspecting a stable loss alone.

The [full research record](RESEARCH.md) covers the evidence review, assumptions, proposed thesis and references. [HANDOFF.md](HANDOFF.md) records decisions and open questions. From the running application use [Idea](http://127.0.0.1:8774/tails/idea), [Working POC](http://127.0.0.1:8774/tails/poc), [Thesis proposal](http://127.0.0.1:8774/tails/thesis), [References](http://127.0.0.1:8774/tails/references), [Knowledge](http://127.0.0.1:8774/tails/knowledge), [Future work](http://127.0.0.1:8774/tails/future) and the [Knowledge map](http://127.0.0.1:8774/map). Use **Print / save PDF** on a reading page to take a section offline.

## Return tomorrow or troubleshoot

| Goal | Command |
| --- | --- |
| Check prerequisites | `python3 tools/setup.py --check` |
| Start or rebuild | `python3 tools/setup.py` |
| Test a running instance | `python3 tools/setup.py --verify` |
| Stop this instance | `python3 tools/setup.py --stop` |
| Test the guide without Docker | `python3 -m unittest tools.test_setup -v` |

If a different checkout or program owns the default port, leave it running. Use `python3 tools/setup.py --port 18774` and open [this alternate link](http://127.0.0.1:18774/tails/poc). Substitute 18774 for 8774 in the other URLs and include `--port 18774` on subsequent commands, including `--stop`. This gives the second checkout its own Compose project.

If Docker is unreachable, check `docker context show` and `docker info` in your terminal. A sandbox denial can require local tool approval even with Docker running. A permissions issue on a managed computer may require its administrator. Keep credentials private. For a default-port startup failure inspect `docker compose ps` and `docker compose logs --tail 60 app`. For an alternate port use the same project name with the suffix, for example `docker compose -p anushka-004-tails-p18774 logs --tail 60 app`. Verify network access if the image build cannot pull packages. Avoid deleting unrelated images or containers.

## Agent instructions

Open the folder containing `compose.yaml` as a local project. Send **`setup`** as your entire chat message. Each entry below points to the same [shared instructions](AGENTS.md). This guide supplies the project-specific commands, example results and research interpretation.

| Client | Project file | How it reaches the guide |
| --- | --- | --- |
| Codex | [AGENTS.md](AGENTS.md) | Reads the project instructions directly |
| [Claude Code](https://code.claude.com/docs/en/memory) | [CLAUDE.md](CLAUDE.md) | Imports the shared instructions with `@AGENTS.md` |
| [Gemini CLI](https://geminicli.com/docs/cli/gemini-md/) | [GEMINI.md](GEMINI.md) | Imports the shared instructions with `@./AGENTS.md` |
| [Cursor](https://cursor.com/docs/context/rules) | [setup.mdc](.cursor/rules/setup.mdc) | An always-applied project rule recognises the chat request |
| [GitHub Copilot](https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions) | [copilot-instructions.md](.github/copilot-instructions.md) | Repository instructions direct an agent to this guide |

For optional [model and effort routing](README.md#choose-a-model-and-effort-for-each-task), send `router on` before your next task and `router off` when finished. Keep the hidden `.agents`, `.codex`, `.cursor` and `.github` directories when moving the project.

Start a fresh session after updating. If automatic instructions are disabled or the shortcut is missed, paste this request.

> Read AGENTS.md and follow SETUP.md for this project. Explain the research, check Docker, start and test the app, then give me the local URL and walk me through the examples.

If asked to install or start Docker, do so on the computer that will run the app and reply **Docker is ready** in the same chat. A remote session's loopback address belongs to that remote environment. For a local launch without agent access, follow the [manual quick start](README.md#manual-quick-start).
