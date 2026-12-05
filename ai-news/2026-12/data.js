window.AI_NEWS_MONTH_DATA["2026-12"] = {
  "label": "December 2026",
  "articles": [
    {
      "slug": "anthropic-publishes-pretraining-loss-curve",
      "category": "Research · AI Evaluation",
      "sortDate": "2026-12-04",
      "dateLabel": "December 4, 2026",
      "title": "Anthropic publishes its pretraining loss curve and argues for broader safety tests",
      "summary": "The company shared how its models’ prediction errors changed over time. The comparison with OpenAI illustrates why better pretraining scores and stronger performance after post-training can advance at different rates.",
      "image": {
        "src": "ai-news/2026-12/images/anthropic-pretraining-loss-curve.png",
        "alt": "Anthropic and OpenAI time series showing falling pretraining loss on each lab’s own code dataset.",
        "caption": "Source: Anthropic. Each lab measures loss on a different dataset and scale."
      },
      "content": [
        {
          "type": "paragraph",
          "text": "Anthropic published a time series of pretraining loss for its models on December 4. Chief Science Officer Jared Kaplan presented it alongside a series OpenAI published in November, then used both to ask what evidence labs should track as their systems become more capable. His proposal combines pretraining loss, direct capability tests and independent evaluation of models used internally."
        },
        {
          "type": "paragraph",
          "text": "Pretraining loss measures how much error a model makes when predicting text. Each lab reports how its own models performed on an internal code dataset. Lower loss indicates better prediction on that dataset, and the curves show how the measure has improved across generations. The laboratories use different datasets and units, so the heights of the two lines cannot establish which lab has the stronger model."
        },
        {
          "type": "heading",
          "text": "What pretraining loss misses"
        },
        {
          "type": "paragraph",
          "text": "Researchers can measure loss before reinforcement learning, when a lab is still deciding how to train and evaluate a system. That makes it an early signal. It can also keep reflecting progress after individual capability tests become too easy to distinguish top models. But later training can improve reasoning or other skills substantially while leaving this particular measurement almost unchanged."
        },
        {
          "type": "paragraph",
          "text": "Kaplan illustrates the difference with three generations of Claude Sonnet. Claude 3.5, 3.6 and 3.7 Sonnet had nearly identical pretraining losses, while their scores on Anthropic’s version of the Epoch Capabilities Index rose from 130 to 133 and then 140. Anthropic reports a similar separation for OpenAI models. GPT-4.5 had lower pretraining loss than o3 on OpenAI’s chart, while o3 scored higher on Anthropic’s capability index."
        },
        {
          "type": "paragraph",
          "text": "That index aggregates several benchmarks and has limitations of its own. Anthropic evaluated Claude at its best internal settings and used public settings for OpenAI models. Some of the tests have also become too easy for leading models. The examples show why the two measures can disagree. The settings and benchmark mix limit what the resulting scores tell readers about relative performance across companies."
        },
        {
          "type": "heading",
          "text": "Where independent evaluation fits"
        },
        {
          "type": "paragraph",
          "text": "The comparison also relies on different model dates. Anthropic generally places Claude models at their internal release, which can precede public availability. Some early points come from near-final checkpoints. Those choices are useful context for interpreting the pace shown on the chart."
        },
        {
          "type": "paragraph",
          "text": "Kaplan argues that any agreement to slow development at specified capability levels would need several measures. A limit tied only to pretraining could steer investment toward post-training, even when the resulting system becomes more capable. The article proposes assessing what models can do on practical tasks and giving independent evaluators enough access to check measurements and examine internal systems that outside researchers cannot test."
        },
        {
          "type": "paragraph",
          "text": "The new disclosure gives researchers a second company’s historical series to study and makes it possible to compare patterns of progress within each lab. Kaplan’s article offers a proposal for how labs could use this information. The question it leaves open is which measurements would reliably flag new risks early enough for developers to investigate them."
        }
      ],
      "sources": [
        {
          "label": "Anthropic: pretraining loss series and evaluation proposal",
          "url": "https://www.anthropic.com/research/measuring-capabilities-pacing-frontier"
        },
        {
          "label": "OpenAI: its November pretraining loss series and pacing proposal",
          "url": "https://openai.com/index/perplexity-and-intelligence/"
        }
      ]
    },
    {
      "slug": "neurips-2026-review-process-reports",
      "category": "Research · Scientific Publishing",
      "sortDate": "2026-12-04",
      "dateLabel": "December 4, 2026",
      "title": "NeurIPS reports a 42% jump in main-track submissions and details its review changes",
      "summary": "Conference chairs published peer-review reports covering the main and specialist tracks, including how they handled reviewer demand, citation checks and an opt-in experiment with AI-assisted reviewing.",
      "image": {
        "src": "ai-news/2026-12/images/neurips-evaluations-submission-statistics.png",
        "alt": "NeurIPS chart showing paper outcomes by contribution type for the Evaluations and Datasets track.",
        "caption": "Source: NeurIPS. Outcomes across 3,757 valid Evaluations & Datasets submissions."
      },
      "content": [
        {
          "type": "paragraph",
          "text": "NeurIPS organizers published reports on December 4 detailing how the conference reviewed papers for its 2026 program. The main track received 30,709 valid submissions, up from 21,575 in 2025, an increase of about 42%. It accepted 7,899 papers, or 25.7% of valid submissions. The final breakdown was 7,495 posters, 292 spotlight presentations and 112 oral presentations."
        },
        {
          "type": "paragraph",
          "text": "The main-track chairs recruited 30,851 reviewers, supported by 3,257 area chairs and 239 senior area chairs. The chairs matched each paper to three reviewers and used emergency assignments when needed. More than 95% of papers received at least three reviews. The report says it was still difficult to reassign outstanding reviews quickly and to apply integrity policies consistently across a committee of that size."
        },
        {
          "type": "heading",
          "text": "Review policy and the voluntary experiment"
        },
        {
          "type": "paragraph",
          "text": "The conference generally barred reviewers from using large language models during peer review to protect authors’ unpublished work and preserve independent assessments. Its approved experiment was an exception for authors who opted in and reviewers who volunteered. The chairs say 5,836 submissions and 4,700 reviewers participated, producing 11,115 reviews. Participating assignments were randomized across an unassisted review group and two forms of assistance. The December report describes the experiment’s design and participation."
        },
        {
          "type": "paragraph",
          "text": "Area chairs assessed review quality without knowing which group each review came from. The organizers said they were still analyzing those assessments, reviewer surveys and assistant interactions. The opt-in design also means the participants may differ from the broader reviewer and author populations."
        },
        {
          "type": "heading",
          "text": "Evaluations and datasets got a broader remit"
        },
        {
          "type": "paragraph",
          "text": "The renamed Evaluations & Datasets track received 3,757 valid submissions, compared with 2,064 for Datasets & Benchmarks in 2025, and accepted 970. The scope widened to cover evaluation methods, tooling and reproducibility. Organizers counted 771 submissions in evaluation methodology and metrics, about a fifth of the track’s total. Authors introducing datasets also had to include machine-readable information about provenance, limitations, potential bias and intended use."
        },
        {
          "type": "paragraph",
          "text": "The track kept its requirements for durable data hosting and structured documentation. It also offered templates and a validation tool so authors could check their dataset metadata before review."
        },
        {
          "type": "paragraph",
          "text": "The track’s chairs described a two-stage citation check. Automated tools flagged references, then chairs manually examined 518 papers with multiple flagged citations and invited authors to provide supporting evidence. They rejected 58 submissions after confirming two or more major citation problems. The report gives that count for the Evaluations & Datasets track. The number reflects confirmed cases under its policy and cannot establish how much writing used AI."
        },
        {
          "type": "paragraph",
          "text": "The Position Paper track separately accepted 137 papers from 586 submissions it assessed, after withdrawals and desk rejections. The three reports show different kinds of demand on the same conference. For authors and reviewers, they also make visible which requirements were applied in each track and where organizers still struggled with reviewer workload, consistency and oversight."
        }
      ],
      "sources": [
        {
          "label": "NeurIPS: main-track review report",
          "url": "https://blog.neurips.cc/2026/12/04/reflections-on-the-neurips-2026-main-track-review-process/"
        },
        {
          "label": "NeurIPS: Evaluations & Datasets review report",
          "url": "https://blog.neurips.cc/2026/12/04/reflections-on-the-neurips-2026-evaluations-datasets-track/"
        },
        {
          "label": "NeurIPS: Position Paper Track review report",
          "url": "https://blog.neurips.cc/2026/12/04/reflections-on-the-neurips-2026-position-paper-track/"
        }
      ]
    },
    {
      "slug": "multiverse-ash-compressed-robot-policy-release",
      "category": "Industry · Robotics",
      "sortDate": "2026-12-04",
      "dateLabel": "December 4, 2026",
      "title": "Multiverse Computing releases smaller robot models that run on an 8 GB Jetson",
      "summary": "Ash-Droid and Ash-Libero compress Physical Intelligence’s π0.5 and fine-tune it for different tasks. The developer reports lower inference memory and higher success rates on selected simulated manipulation tests.",
      "image": {
        "src": "ai-news/2026-12/images/ash-compact-robot-model.png",
        "alt": "Multiverse Computing’s launch graphic for the Ash robot models.",
        "caption": "Source: Multiverse Computing. The release artwork summarizes the developer’s measurements."
      },
      "content": [
        {
          "type": "paragraph",
          "text": "Multiverse Computing introduced Ash-Droid and Ash-Libero on December 4, two smaller versions of Physical Intelligence’s π0.5 robot model. Both take camera images and a written instruction and return a short sequence of robot movements. The practical goal is to run that computation on a computer the robot can carry, while leaving memory and processing capacity for the rest of its control system."
        },
        {
          "type": "paragraph",
          "text": "The company reports that it reduced the original 3.62-billion-parameter checkpoint to 1.51 billion parameters for Ash-Droid and 1.46 billion for Ash-Libero. The corresponding weight files are 3.02 GB and 2.92 GB, down from 7.47 GB. Researchers retrained each compressed model to reproduce its larger teacher’s behavior, then fine-tuned the two versions on different data. Ash-Droid builds on a generalist checkpoint trained with recordings from physical robots. Ash-Libero specializes in simulated tabletop manipulation."
        },
        {
          "type": "heading",
          "text": "Training data explains much of the improvement"
        },
        {
          "type": "paragraph",
          "text": "On nine MolmoSpaces tasks, Ash-Droid completed an average of 30.8% of trials, compared with 20.5% for the original DROID checkpoint in the company’s tests. A full-size teacher with additional simulation training already scored 29.9%. Multiverse credits the choice of training data for most of the improvement over the original checkpoint. The compression result is that a model about two-fifths the size retained performance close to that stronger teacher in this test."
        },
        {
          "type": "figure",
          "src": "ai-news/2026-12/images/ash-molmospaces-results.png",
          "alt": "A model-size and average task-success plot highlighting Ash-Droid and the original π0.5 on the MolmoSpaces benchmark.",
          "caption": "Source: Multiverse Computing. The chart compares a selected set of models and reports the company’s nine-task mean."
        },
        {
          "type": "paragraph",
          "text": "The tabletop model tells a similar story. On LIBERO-PRO, where test scenes vary in objects, placement and other conditions, the original scored 53.7%. Compression and teacher-guided retraining alone produced 53.9%. Fine-tuning took that figure to 58.1%, with the biggest gains on changed environments and moved objects. All three figures come from the developer’s simulation tests."
        },
        {
          "type": "heading",
          "text": "What fits on the onboard computer"
        },
        {
          "type": "paragraph",
          "text": "On a desktop RTX 5080, the company reports that the DROID model’s peak memory under TensorRT fell from 7.0 GB to 3.3 GB, and median inference time fell from 53.6 to 25.7 milliseconds. Both were measured on a single input under the same test setup."
        },
        {
          "type": "paragraph",
          "text": "On an 8 GB Jetson Orin Nano Super, Multiverse measured median TensorRT inference times of 230 milliseconds for Ash-Droid and 221 milliseconds for Ash-Libero. These times cover one model decision returning a chunk of actions. They exclude the time it takes the robot to carry out the task. The original checkpoint ran out of memory under the company’s tested configuration. PyTorch’s team has reported running the original on the same board with a different software stack and a longer action chunk, so the two timing results are not directly comparable."
        },
        {
          "type": "paragraph",
          "text": "The public model cards describe the checkpoints and their intended settings. Both model repositories require accepting access conditions to download the files. The reported benchmarks quantify performance under specific conditions. Deployment on a physical robot still calls for tests of perception, delays and safe responses to unexpected objects or failed actions."
        }
      ],
      "sources": [
        {
          "label": "Multiverse Computing: Ash release, evaluation and hardware results",
          "url": "https://huggingface.co/blog/MultiverseComputingCAI/ash-a-compact-robot-model"
        },
        {
          "label": "Multiverse Computing: Ash-Droid model card",
          "url": "https://huggingface.co/MultiverseComputingCAI/Ash-DROID"
        },
        {
          "label": "Multiverse Computing: Ash-Libero model card",
          "url": "https://huggingface.co/MultiverseComputingCAI/Ash-LIBERO"
        },
        {
          "label": "PyTorch: running π0.5 with ExecuTorch and TensorRT",
          "url": "https://pytorch.org/blog/executorch-tensorrt-pytorch-robot-policies-at-nvidia-tensorrt-speed/"
        }
      ]
    },
    {
      "slug": "ditchley-dumfries-house-ai-principles",
      "category": "Industry · AI Governance",
      "sortDate": "2026-12-04",
      "dateLabel": "December 4, 2026",
      "title": "Ditchley publishes AI principles on independent testing, human accountability and work",
      "summary": "The ten Dumfries House Principles call for testing high-risk systems before deployment, preserving the right to appeal consequential decisions to a person and protecting routes into early-career work.",
      "image": {
        "src": "ai-news/2026-12/images/dumfries-house-principles.jpg",
        "alt": "Participants in the earlier AI summit at Dumfries House pose for a group photo.",
        "caption": "Source: The Ditchley Foundation. Participants at the September summit that started the discussions."
      },
      "content": [
        {
          "type": "paragraph",
          "text": "The Ditchley Foundation published the Dumfries House Principles on Artificial Intelligence on December 4. The ten principles grew out of a September meeting convened by King Charles III in Scotland and subsequent discussions facilitated by the foundation. The King hosted a reception at Buckingham Palace to mark their publication. Ditchley listed contributors from technology companies, civil society, universities, government and philanthropy."
        },
        {
          "type": "paragraph",
          "text": "The document pairs a case for using AI to advance scientific discovery and public services with a call for testing before deployment where the potential harm is severe or irreversible. It proposes shared standards that can evolve alongside the technology, supported by internal testing and independent evaluators. Ditchley describes these principles as a voluntary framework for the choices developers, institutions and governments face."
        },
        {
          "type": "heading",
          "text": "What meaningful human accountability would require"
        },
        {
          "type": "paragraph",
          "text": "The principles say people should be able to appeal highly consequential decisions in areas such as healthcare, justice and education to a person with authority to change the outcome. They also call for oversight when software moves into the physical world through robotics, vehicles and sensors. In those settings, they suggest comparing safety with the human activity a system would replace."
        },
        {
          "type": "paragraph",
          "text": "The text also asks that people be told when they are interacting with an AI system and when it creates something. It calls for particular protection against manipulation for children and vulnerable adults. The authors link these safeguards to people’s ability to understand when a system is shaping the choices in front of them."
        },
        {
          "type": "paragraph",
          "text": "The document places responsibility on both companies that develop systems and institutions that put them into use. A developer can disclose a model’s limits, for example, while a service provider controls who can dispute a decision based on its output. The framework leaves questions such as the required evidence, the evaluator’s access and the process for resolving appeals to the organizations and authorities that would implement it."
        },
        {
          "type": "heading",
          "text": "Entry-level work and the costs of infrastructure"
        },
        {
          "type": "paragraph",
          "text": "The principles call on employers, governments and philanthropy to invest in training and preserve the kinds of entry-level work through which people build experience. In education, they recommend developing skills people can use both with and independently of AI, with particular attention to groups that have had less access to education. These are priorities for managing changes in work, without a forecast of how many roles will be created or lost."
        },
        {
          "type": "paragraph",
          "text": "The authors say that communities hosting AI infrastructure should see tangible benefits from it. They also see growing demand for compute as an opportunity to invest in more sustainable energy systems."
        },
        {
          "type": "paragraph",
          "text": "Ditchley also calls for decisions about AI infrastructure to account for energy, water, land and other environmental costs, with communities involved in those decisions. Publication gives participants a common statement of priorities. The practical decisions now sit with the organizations that would fund independent tests, establish an appeals process, invest in training or negotiate how infrastructure affects local communities."
        }
      ],
      "sources": [
        {
          "label": "The Ditchley Foundation: December 4 announcement",
          "url": "https://www.ditchley.com/news/ditchley-launches-the-dumfries-house-principles-on-ai"
        },
        {
          "label": "The Ditchley Foundation: full Dumfries House Principles",
          "url": "https://theditchleyfoundation.my.salesforce.com/sfc/p/8d000001zOYI/a/Q500000AiZ5x/GHU2HtAmuE3rJMkrOG0qXJ367SdpOQnBhszEADYcLFs"
        },
        {
          "label": "Dumfries House: the September summit and publication",
          "url": "https://dumfries-house.org.uk/2026/12/04/the-dumfries-house-principles-on-artificial-intelligence-published/"
        }
      ]
    },
    {
      "slug": "ibm-cofrnets-december-guide-and-colab",
      "category": "Research · Model Architecture",
      "sortDate": "2026-12-04",
      "dateLabel": "December 4, 2026",
      "title": "IBM publishes its CoFrNets research guide and adds a browser-based example",
      "summary": "The guide shows researchers how to experiment with continued-fraction layers. November studies found that the layers can shrink several tested models, with results that depend on the baseline and task.",
      "image": {
        "src": "ai-news/2026-12/images/ibm-cofrnets-feedforward-figure.png",
        "alt": "IBM’s diagram of a continued-fraction architecture that can replace feedforward modules in several language model designs.",
        "caption": "Source: IBM researchers. Figure 1 from the November preprint on gated continued-fraction layers."
      },
      "content": [
        {
          "type": "paragraph",
          "text": "IBM Research published a guide to its CoFrNets code on December 4, explaining how to try several versions of a neural-network architecture inspired by continued fractions. The repository also added a Google Colab entry point for an interactive example that fits simple functions. The code’s initial release commit dates to November 30, and the findings discussed in the guide come from earlier papers."
        },
        {
          "type": "paragraph",
          "text": "CoFrNets are an option for the feedforward part of a model, which transforms the representation of each token between other processing steps. In many language-model architectures, a standard feedforward layer temporarily expands that representation before reducing it again. IBM’s researchers instead use a sequence of nested fractional operations to transform it without the same expansion. They studied this approach in dense models and in mixture-of-experts models, where only selected components are used for a token."
        },
        {
          "type": "heading",
          "text": "Why the layers were difficult to train"
        },
        {
          "type": "paragraph",
          "text": "Fractions can generate extreme values when a denominator approaches zero. Earlier versions used a small floor and could require training the components in stages, complicating otherwise standard training setups. One November study uses logarithms and exponentials to implement the division step. Another changes how the denominators are parametrized, using a mathematical constraint to keep them away from problematic values."
        },
        {
          "type": "paragraph",
          "text": "In the latter study, the team’s modified GPT-2 XL models had 985 million parameters versus 1.5 billion for its standard comparison. On WikiText-103, the modified model recorded perplexity of 16.13 versus 17.50 for the standard model when pretrained on OpenWebText. Lower perplexity means better text prediction on that evaluation. Comparisons trained on a different corpus were mixed across datasets."
        },
        {
          "type": "heading",
          "text": "Parameter savings depend on the comparison"
        },
        {
          "type": "paragraph",
          "text": "The repository includes a PyTorch implementation, a tabular classification example and a language-model example. This gives researchers several ways to test the layers before committing to a larger training run. The small language-model example can run on a CPU, while the repository’s GPT-2 training example needs GPUs."
        },
        {
          "type": "paragraph",
          "text": "The image-generation experiments show why the baseline matters. A modified diffusion model used 493 million parameters versus 678 million with the standard expanded feedforward layers. IBM also tested a standard model reduced to 493 million parameters. On the study’s image-distribution score, the continued-fraction version slightly improved upon the matched-size standard model, while the larger standard model scored best."
        },
        {
          "type": "paragraph",
          "text": "The throughput comparisons put the parameter counts in context. For the GPT-2 XL experiment, the modified model processed about 1.20 billion tokens per day, compared with 1.15 billion for the expanded standard model and 1.21 billion for the smaller standard model. Gains in model size and training speed need to be measured separately."
        },
        {
          "type": "paragraph",
          "text": "The public package gives researchers a way to inspect these tradeoffs and try alternative layers with their own data and hardware. The Colab example illustrates how the layers fit simple functions. The results for language and diffusion models come from the full training experiments, where the relevant questions are how much memory, training time and accuracy change together."
        }
      ],
      "sources": [
        {
          "label": "IBM Research: December 4 CoFrNets guide",
          "url": "https://research.ibm.com/blog/ibm-is-open-sourcing-cofrnets"
        },
        {
          "label": "IBM: December 4 Colab integration",
          "url": "https://github.com/IBM/CoFrNets/commit/a4ce7e06e87c"
        },
        {
          "label": "Dhurandhar et al.: non-expanding gated continued-fraction layers",
          "url": "https://arxiv.org/abs/2611.26835v1"
        },
        {
          "label": "Pal et al.: spectral parametrization and language and image experiments",
          "url": "https://arxiv.org/abs/2611.32041v1"
        }
      ]
    },
    {
      "slug": "ai2-molmo3-grounding-3d-open-release",
      "category": "Research · Spatial AI",
      "sortDate": "2026-12-03",
      "dateLabel": "December 3, 2026",
      "title": "Ai2 releases Molmo 3 with open weights, grounding data and 3D perception tools",
      "summary": "The 4B and 8B models combine depth, surface orientation, pointing and segmentation. Their report shows strong results on selected spatial tasks, while specialist systems and frontier models retain advantages on some comparisons.",
      "image": {
        "src": "ai-news/2026-12/images/molmo3-source.png",
        "alt": "Ai2’s published examples of Molmo 3 spatial grounding and geometry tasks.",
        "caption": "Source: Ai2. Research examples and annotations from the Molmo 3 release, rather than a claim of general autonomous-robot safety."
      },
      "content": [
        {
          "type": "paragraph",
          "text": "Ai2 released Molmo 3 on December 3, introducing four-billion- and eight-billion-parameter vision-language models with training data, code and evaluation resources. The models combine geometric perception with visual grounding: estimating depth and surface orientation, identifying corresponding points across views and locating or outlining objects described in natural language. The release includes eleven new datasets and eleven evaluation benchmarks."
        },
        {
          "type": "paragraph",
          "text": "The distinction from ordinary image description is concrete. Recognizing a kettle is different from locating its handle, estimating how far away it is or identifying the same point in another camera view. Molmo 3 brings several of those tasks into one model while retaining broader image and video understanding."
        },
        {
          "type": "heading",
          "text": "Architecture and data both contribute"
        },
        {
          "type": "paragraph",
          "text": "Molmo 3 extends a pointing architecture that selects image locations through specialized tokens and attention, rather than writing coordinates as ordinary text. A related mask token supports segmentation, with a lightweight refinement step improving boundaries. The model can also accept depth input, and estimates whether a described object or location is present before returning a grounding result."
        },
        {
          "type": "paragraph",
          "text": "The training pipelines combine existing geometric data, synthetic examples and human annotation. For some datasets, individual points are checked against depth, camera calibration or agreement between estimators. In the DoPoints data, instructions are associated with locations and directions of movement, with humans reviewing uncertain annotations. These steps improve the basis for supervision without making every generated instruction correct."
        },
        {
          "type": "heading",
          "text": "Strong comparisons are task-specific"
        },
        {
          "type": "paragraph",
          "text": "On the report’s depth evaluation, the eight-billion-parameter model reaches 83.0 on a measure of estimates falling within a factor of 1.25 of reference depth, compared with 62.0 for Gemini 4 Argon. The measure averages across seventeen datasets. It is not a general score for understanding every image or operating a robot."
        },
        {
          "type": "paragraph",
          "text": "The results are also mixed in useful ways. On one referring-expression segmentation benchmark, Molmo 3 8B scores 68.7 mean intersection over union, slightly behind Gemini 4 Argon at 69.5. A specialist segmentation model performs better on another benchmark involving object attributes and refusals. The report also notes a small decline on long-video tasks relative to Molmo 2."
        },
        {
          "type": "paragraph",
          "text": "Controlled robotics comparisons change the vision-language backbone while keeping the policy recipe fixed. Gains on harder simulated tasks suggest that better spatial representations can help manipulation, but those experiments do not establish reliable operation in arbitrary physical environments. The report includes additional real-world tests with their own scope."
        },
        {
          "type": "paragraph",
          "text": "The open release gives researchers more of the artifacts needed to investigate these capabilities and their failures. For applications, the important next test is whether geometric estimates and grounding remain dependable under the camera conditions, objects and action constraints of the intended setting."
        }
      ],
      "sources": [
        {
          "label": "Ai2: December 3 Molmo 3 release",
          "url": "https://huggingface.co/blog/allenai/molmo3"
        },
        {
          "label": "Ai2: complete Molmo 3 report",
          "url": "https://allenai.org/papers/molmo3"
        }
      ]
    },
    {
      "slug": "google-medgemma2-health-model-release",
      "category": "Research · Health AI",
      "sortDate": "2026-12-03",
      "dateLabel": "December 3, 2026",
      "title": "Google releases MedGemma 2 models for developers building health applications",
      "summary": "The new family adds clinical tool use and visual grounding, with different model sizes and memory requirements. Google presents the models as development starting points requiring validation, rather than ready-made clinical decision systems.",
      "image": {
        "src": "ai-news/2026-12/images/medgemma2-source.png",
        "alt": "Google’s official MedGemma 2 capability diagram.",
        "caption": "Source: Google Research. Published model-capability illustration, rather than a patient outcome or a clinical approval."
      },
      "content": [
        {
          "type": "paragraph",
          "text": "Google Research introduced MedGemma 2 on December 3, expanding its health-focused model family with clinical tool use and more detailed visual grounding. Based on Gemma 4, the release includes different sizes for different computing budgets. Google positions the models as resources for developers who will adapt and validate health applications, not as systems to use directly for clinical decisions."
        },
        {
          "type": "paragraph",
          "text": "The family includes a twenty-six-billion-parameter mixture-of-experts configuration with about four billion active parameters, alongside a smaller E4B configuration. Model size, active parameters and actual deployment memory are different quantities. Google estimates approximately fifty-eight gigabytes and eighteen gigabytes for sixteen-bit versions, with selected mixed-four-bit configurations requiring roughly four to five gigabytes."
        },
        {
          "type": "heading",
          "text": "Tool use extends the workflow beyond an answer"
        },
        {
          "type": "paragraph",
          "text": "The release adds support for clinical workflows involving tools, including structured health-record access through FHIR, database queries and code execution. Such capabilities let a model request information or perform a calculation within a larger application. They do not supply permission to access a patient record, and the surrounding system still has to enforce authorization and check the result."
        },
        {
          "type": "paragraph",
          "text": "Visual grounding is another focus. A model can connect a finding to a region in a medical image instead of only generating a description. That can make a result more inspectable, but an indicated region is not by itself proof that a diagnosis is correct. Evaluation needs to consider both the language output and its relationship to the image."
        },
        {
          "type": "paragraph",
          "text": "Google reports improvements over its general-purpose base models across selected medical evaluations. Relative improvements should not be mistaken for percentage-point gains, and benchmark performance does not directly measure the consequences of using a system with real patients. The report’s comparisons describe the tested model versions and tasks."
        },
        {
          "type": "heading",
          "text": "A developer release still needs application-level evidence"
        },
        {
          "type": "paragraph",
          "text": "Clinical data, workflows and populations differ across organizations. A model adapted to one record format or imaging distribution may behave differently elsewhere. Google emphasizes additional validation and adaptation before use. The release is therefore distinct from regulatory authorization, an independently established clinical benefit or approval for an application’s intended purpose."
        },
        {
          "type": "paragraph",
          "text": "The smaller configurations may widen experimentation with local or resource-constrained systems, while the larger model supports a different deployment tradeoff. Lower memory requirements do not establish equal quality across model sizes or remove the operational requirements of handling sensitive information."
        },
        {
          "type": "paragraph",
          "text": "MedGemma 2 supplies a new set of model capabilities for research and development in health AI. Its practical contribution will depend on how developers connect tools, evaluate failure modes and test the complete application with appropriate evidence. The launch establishes availability of development resources; it does not settle those downstream clinical questions."
        }
      ],
      "sources": [
        {
          "label": "Google Research: December 3 MedGemma 2 release, evaluations and limitations",
          "url": "https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/"
        }
      ]
    },
    {
      "slug": "microsoft-mai-transcribe25-speech-release",
      "category": "Industry · Speech AI",
      "sortDate": "2026-12-03",
      "dateLabel": "December 3, 2026",
      "title": "Microsoft launches MAI Transcribe 2.5 with 65-language support and keyword customization",
      "summary": "The speech model is priced at $0.10 per audio hour and supports up to 10,000 custom keywords. Its reported improvements distinguish transcription word errors from speaker-attribution errors and identify the datasets used.",
      "image": {
        "src": "ai-news/2026-12/images/mai-transcribe25-source.png",
        "alt": "Microsoft’s official wordmark.",
        "caption": "Source: Microsoft. Official company identity; the article reports the December 3 MAI Transcribe 2.5 release."
      },
      "content": [
        {
          "type": "paragraph",
          "text": "Microsoft AI launched MAI Transcribe 2.5 on December 3, extending its speech-recognition model to sixty-five languages and adding support for up to ten thousand custom keywords. The company lists a price of ten cents per audio hour and access through Foundry, OpenRouter, Microsoft AI Labs and Vercel. The release targets transcription workflows in which specialist vocabulary and multiple speakers can create different kinds of error."
        },
        {
          "type": "paragraph",
          "text": "Microsoft reports a twenty-three percent relative reduction in word error rate compared with MAI Transcribe 2 across the sixty languages supported by the earlier model. A relative reduction is not a twenty-three-percentage-point gain. The starting error rate and the evaluation population determine how large the absolute change is."
        },
        {
          "type": "heading",
          "text": "Benchmark coverage needs to stay attached to the score"
        },
        {
          "type": "paragraph",
          "text": "The FLEURS evaluation covers sixty-four languages, with Serbian excluded because of a script difference in the reference setup. That evaluation count differs from the sixty-five languages listed as supported by the product. Treating them as the same would overstate what the reported score directly tests."
        },
        {
          "type": "paragraph",
          "text": "The announcement also cites an independent evaluation covering twenty-one languages. That supplies another comparison, but it remains a different population from all product languages or a customer’s recordings. Accent, background noise, microphone quality and specialist terminology can change transcription difficulty."
        },
        {
          "type": "paragraph",
          "text": "Custom keywords provide a way to steer recognition toward names and domain vocabulary. A large keyword limit can be useful for professional settings, but it does not mean every listed word will always be recognized or that unrelated speech errors disappear. The complete transcript still needs to be evaluated for the intended workload."
        },
        {
          "type": "heading",
          "text": "Speaker attribution is a separate measurement"
        },
        {
          "type": "paragraph",
          "text": "For difficult meeting audio, Microsoft reports a sixty-six percent reduction in word diarization error rate. That metric concerns which speaker is associated with the recognized words and should not be substituted for ordinary transcription word error rate. A system can improve one while leaving important errors in the other."
        },
        {
          "type": "paragraph",
          "text": "The company also reports processing an hour of audio in under six seconds in its throughput tests. That is a specified inference-performance claim, rather than a guarantee that every end-to-end customer request, including transfer and queue time, finishes within six seconds. Comparisons with other services depend on the same distinction."
        },
        {
          "type": "paragraph",
          "text": "The release adds a lower-cost speech option with broader language coverage and customization. Organizations considering it will get the clearest evidence from representative recordings, checking text accuracy, speaker attribution and processing conditions separately. The published benchmarks are useful starting points, while performance on the actual audio remains the relevant deployment test."
        }
      ],
      "sources": [
        {
          "label": "Microsoft AI: December 3 MAI Transcribe 2.5 release and evaluation notes",
          "url": "https://microsoft.ai/news/mai-transcribe-2-5/"
        }
      ]
    },
    {
      "slug": "wef-future-jobs2027-employer-expectations",
      "category": "Hiring · Workforce Research",
      "sortDate": "2026-12-03",
      "dateLabel": "December 3, 2026",
      "title": "WEF’s Future of Jobs 2027 report projects workforce changes from an employer survey",
      "summary": "Released December 3, the report surveys 1,568 companies about 2027–2032. Its net 89 million projected jobs reflect several macrotrends, while the AI-specific estimate is separate; neither figure measures jobs already created.",
      "image": {
        "src": "ai-news/2026-12/images/wef-future-jobs2027-source.png",
        "alt": "The official cover of the World Economic Forum’s Future of Jobs Report 2027.",
        "caption": "Source: World Economic Forum. The report is titled 2027 and was released December 3, 2026; its projections concern 2027–2032."
      },
      "content": [
        {
          "type": "paragraph",
          "text": "The World Economic Forum released its Future of Jobs Report 2027 on December 3, 2026, presenting employer expectations for changes through 2032. The report draws on 1,568 company responses spanning twenty-eight industries and fifty-five economies. Participating firms collectively employ more than twenty-four million people. These are survey-based projections, rather than counts of job changes that have already occurred."
        },
        {
          "type": "paragraph",
          "text": "The year in the title should not obscure the publication date. This is a new December 3 release about the coming five-year period. It therefore belongs in today’s Daily, while its findings cannot be retroactively inserted as available evidence into a Weekly covering November 23–29."
        },
        {
          "type": "heading",
          "text": "The headline jobs estimate covers several forces"
        },
        {
          "type": "paragraph",
          "text": "The report projects 217 million jobs created and 128 million displaced, for a net increase of eighty-nine million. Those estimates combine multiple macrotrends, including technology, demographic change, economic conditions, environmental pressures and geopolitical shifts. They should not be reported as jobs created or eliminated by AI alone."
        },
        {
          "type": "paragraph",
          "text": "Its separate AI-specific projection is close to balance, with an estimated net increase of about four hundred thousand jobs. That aggregate can conceal large changes between occupations and locations. It is an expectation-based estimate, not a causal measurement of AI’s employment effect or a promise that a particular worker’s role will remain stable."
        },
        {
          "type": "paragraph",
          "text": "The projection combines employer responses with ILO employment data. The occupations meeting the report’s coverage threshold represent about 1.48 billion formal-economy jobs, approximately 48% of estimated global employment. The authors warn against extrapolating its conclusions to all employment; the global headline is bounded by that covered population."
        },
        {
          "type": "heading",
          "text": "The survey represents large employers"
        },
        {
          "type": "paragraph",
          "text": "Data collection ran from May to September 2026. The methodology targets major multinational and significant national employers, with a minimum company size of five hundred employees. Small enterprises and the informal sector are outside the intended scope. Those boundaries matter when interpreting the report as evidence about the future of work globally."
        },
        {
          "type": "paragraph",
          "text": "Employer expectations can change with economic conditions, policy and technology. They also describe intended staffing and skills strategies rather than a verified record of completed action. Differences from earlier survey editions may reflect changing respondents and methods as well as genuine shifts in expectations."
        },
        {
          "type": "paragraph",
          "text": "The report estimates that forty percent of core skills will change over the period. It also projects that sixty-four of every hundred workers will need training, including fourteen who may not receive it. These figures point to a potential gap between anticipated skill needs and training access, rather than measuring a current training failure across all workers."
        },
        {
          "type": "paragraph",
          "text": "For educators and workforce planners, the report offers a structured view of what large employers expect to need. It is most useful alongside observed hiring, employment and training data. Keeping projections separate from actual outcomes makes it possible to test those expectations over time, rather than treating the headline numbers as a description of jobs already gained or lost."
        }
      ],
      "sources": [
        {
          "label": "World Economic Forum: December 3 release and key findings",
          "url": "https://www.weforum.org/publications/the-future-of-jobs-report-2027/"
        },
        {
          "label": "World Economic Forum: complete report and survey methodology",
          "url": "https://reports.weforum.org/docs/WEF_Future_of_Jobs_Report_2027.pdf"
        }
      ]
    },
    {
      "slug": "anthropic2026-midterms-claude-usage-study",
      "category": "Research · Elections and AI",
      "sortDate": "2026-12-03",
      "dateLabel": "December 3, 2026",
      "title": "Anthropic studies Claude use around the 2026 midterms, with separate conversation and account samples",
      "summary": "The retrospective describes election-related requests and policy-enforcement activity in selected US consumer usage. It does not measure how Claude changed votes, political beliefs or election outcomes.",
      "image": {
        "src": "ai-news/2026-12/images/anthropic-midterms-source.webp",
        "alt": "Anthropic’s published chart of political and election-related Claude conversations.",
        "caption": "Source: Anthropic. Aggregate study chart; its weekly and daily samples use different windows and counting conventions."
      },
      "content": [
        {
          "type": "paragraph",
          "text": "Anthropic published a study on December 3 examining how people used Claude around the 2026 United States midterm elections. The analysis uses separate samples of conversations and active accounts to describe political questions, voting information and attempted policy violations. It is a retrospective platform study, rather than an experiment measuring the effect of AI on political behavior."
        },
        {
          "type": "paragraph",
          "text": "The weekly conversation sample contains one million US consumer conversations per week from October 12 through November 8. A separate daily sample covers 125,000 conversations per day from October 31 through November 6. The account analysis covers 250,000 active US accounts from October 29 through November 5, with a maximum of forty conversations sampled per account."
        },
        {
          "type": "heading",
          "text": "Conversations and people have different denominators"
        },
        {
          "type": "paragraph",
          "text": "On Election Day, the study classifies 9.6% of sampled conversations as political and 5.3% as election-related. In the separate account sample, twenty-one percent of accounts had some political conversation, ten percent discussed the election and 3.4% sought voting information. An account-level share cannot be substituted for a conversation-level share or generalized to all US voters."
        },
        {
          "type": "paragraph",
          "text": "The report says information seeking accounted for most election-related use. Requests asking for help deciding how to vote formed a much smaller share of all conversations: about 0.2% on Election Day, compared with roughly 0.05% in the weekly measurement. These are classifications of requests, not evidence that the model determined the user’s final decision."
        },
        {
          "type": "heading",
          "text": "Enforcement signals do not count successful interference"
        },
        {
          "type": "paragraph",
          "text": "Anthropic reports that a very small fraction of conversations were flagged as policy-violating attempts and describes banning hundreds of accounts. Attempted misuse, a classifier flag, an account action and a successful harmful campaign are different outcomes. The reported rate does not establish the prevalence of successful election interference or measure activity outside Claude."
        },
        {
          "type": "paragraph",
          "text": "The weekly and daily analyses also use different time conventions and counting rules. Weekly windows use UTC and count a conversation by its last activity, while daily windows use Pacific time and can count a conversation on multiple active days. Some product scope differs from earlier reports. These details limit direct comparisons of percentages across charts or prior publications."
        },
        {
          "type": "paragraph",
          "text": "The research relies on aggregate classification and the company’s privacy-preserving analysis procedures. It does not give outside readers unrestricted access to the underlying private conversations. As a provider-run study, it supplies useful information about one platform while leaving independent validation and broader population inference constrained."
        },
        {
          "type": "paragraph",
          "text": "The contribution is a clearer account of what selected users asked an assistant during an election period. It cannot establish persuasion effects, partisan impact or an effect on the election result. Those questions require different evidence and should remain separate from the usage patterns reported here."
        }
      ],
      "sources": [
        {
          "label": "Anthropic: December 3 study, sampling methods and limitations",
          "url": "https://www.anthropic.com/research/2026-midterms"
        }
      ]
    },
    {
      "slug": "openai-dots-plus-global-expansion",
      "category": "Industry · Personal Agents",
      "sortDate": "2026-12-02",
      "dateLabel": "December 2, 2026",
      "title": "OpenAI expands Dots to Plus and additional regions, with feature-specific controls",
      "summary": "The expansion brings its personal agent to more ChatGPT plans and markets. Connected services, credential access, purchases and upcoming email features retain distinct permissions and availability conditions.",
      "image": {
        "src": "ai-news/2026-12/images/dots-expansion-source.webp",
        "alt": "OpenAI’s published Dots interface illustration.",
        "caption": "Source: OpenAI. Product interface illustration; available connections depend on account, region and permission settings."
      },
      "content": [
        {
          "type": "paragraph",
          "text": "OpenAI announced a wider rollout of Dots on December 2, bringing its personal agent to ChatGPT Plus worldwide and expanding Pro availability to the European Economic Area, United Kingdom and Switzerland. The company also describes global access for Business Standard and Premium, with Enterprise administrators controlling organizational access. Individual features remain subject to their own eligibility and rollout conditions."
        },
        {
          "type": "paragraph",
          "text": "Dots is designed to carry out work across connected services rather than only answer questions inside a chat. Its cloud computer and plugin ecosystem can connect an agent to information and actions elsewhere. The larger rollout changes who can use that system; it does not imply that every user has connected every service or granted unrestricted access."
        },
        {
          "type": "heading",
          "text": "Permissions follow the connected workflow"
        },
        {
          "type": "paragraph",
          "text": "The announcement describes a catalog of more than ten thousand plugins. Catalog size measures available integrations, not the number active in a particular account or the quality of every integration. A useful evaluation still needs to ask what data a connection exposes and what actions it allows."
        },
        {
          "type": "paragraph",
          "text": "OpenAI also describes 1Password integration with approval around credential access. Providing a credential to a task is different from allowing an agent to use every item in a vault. The relevant boundary is the access granted for the workflow and the review required before consequential actions."
        },
        {
          "type": "paragraph",
          "text": "Wallet features are available to eligible Plus and Pro users in the United States. The announcement says users review each purchase. That is a narrower arrangement than an agent buying goods autonomously without a final decision from the account holder. Geography and plan conditions should remain attached to the feature."
        },
        {
          "type": "heading",
          "text": "Some communication features are still forthcoming"
        },
        {
          "type": "paragraph",
          "text": "Dots can be reached through ChatGPT and supported communication surfaces, including Slack and eligible messaging arrangements. The release also discusses CarPlay. Its own email address and meeting-assistance features are described as coming soon, so they should not be presented as already available with the December 2 expansion."
        },
        {
          "type": "paragraph",
          "text": "These connections create a workflow spanning the model, an execution environment and third-party services. Errors can arise at any of those layers: the agent can misunderstand an instruction, retrieve incomplete context or apply an action to the wrong destination. Broader availability therefore needs to be assessed alongside approval boundaries and the ability to inspect or revoke connections."
        },
        {
          "type": "paragraph",
          "text": "The immediate development is a substantial expansion of access to an existing agent product. It provides more people and organizations with a route to test delegated tasks. The announcement does not establish an observed productivity gain or a reliable completion rate for all those tasks, and the future features should be evaluated when their actual releases and controls are available."
        }
      ],
      "sources": [
        {
          "label": "OpenAI: December 2 Dots expansion, plans and feature conditions",
          "url": "https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/"
        }
      ]
    },
    {
      "slug": "openai-frontier-intelligence-demand-report",
      "category": "Research · Workplace AI",
      "sortDate": "2026-12-02",
      "dateLabel": "December 2, 2026",
      "title": "OpenAI reports rising frontier-model use among business users, without measuring productivity gains",
      "summary": "The analysis tracks requests per active Business and Enterprise user from April 20 to November 22. Its associations between benchmarks and usage describe selected customer behavior, rather than causal effects on output, profits or employment.",
      "image": {
        "src": "ai-news/2026-12/images/frontier-demand-source.png",
        "alt": "OpenAI’s official cover artwork for its frontier-intelligence demand report.",
        "caption": "Source: OpenAI. Publisher-provided report artwork; the article distinguishes platform usage from economic outcomes."
      },
      "content": [
        {
          "type": "paragraph",
          "text": "OpenAI published an analysis of demand for frontier intelligence on December 2, examining how business customers used increasingly capable models during 2026. In its Business and Enterprise population, requests per active user to frontier models grew about three and a half times between April 20 and November 22. Requests across all models grew about 1.4 times. These are platform-usage measures, not estimates of output or economic value."
        },
        {
          "type": "paragraph",
          "text": "The report defines frontier models as the large reasoning configurations in the relevant Sol and Astra families. That definition does not include every newer model or every request in ChatGPT. The distinction matters because a shift between model categories can change the frontier share without implying an equivalent increase in the number of workers using AI."
        },
        {
          "type": "heading",
          "text": "The unit is an active platform user"
        },
        {
          "type": "paragraph",
          "text": "The analysis follows requests per active user and uses matched groups for some comparisons. It therefore asks how use changes within a selected customer population, rather than measuring the share of all businesses adopting AI. Users who are not active, organizations that do not buy these plans and activity on other providers are outside this observation."
        },
        {
          "type": "paragraph",
          "text": "OpenAI relates changes in model capabilities to usage across nineteen organizational departments. It reports a positive association between benchmark improvements and subsequent request growth. A correlation does not identify the cause: product availability, pricing, customer composition, training and workflow changes may also influence which models people select."
        },
        {
          "type": "paragraph",
          "text": "The release follows GPT-5.5 in April, GPT-5.6 in July and GPT-6 in September as reference points for capability changes. Those launches are background to this new analysis. The December 2 event is publication of the demand report, rather than another release of those models."
        },
        {
          "type": "heading",
          "text": "More requests can mean several different things"
        },
        {
          "type": "paragraph",
          "text": "Higher request volume can reflect a useful new task, more intensive work on an existing task, experimentation or repeated attempts after an unsatisfactory result. The report does not directly distinguish every one of those possibilities. It also does not measure a net change in headcount, an independently assessed return on investment or a causal increase in employee productivity."
        },
        {
          "type": "paragraph",
          "text": "The evidence is nevertheless useful for studying how demand responds within a large provider’s commercial product. It suggests that business use has not simply saturated at the capability level available earlier in the year. That interpretation should remain conditional on the report’s population, model definitions and observational design."
        },
        {
          "type": "paragraph",
          "text": "For research on AI at work, the next step is to connect usage measures with task outcomes and the work required to review or repair results. That would help distinguish increased consumption from increased value. This report supplies an account of demand on one platform, while leaving those broader workplace and economic questions open."
        }
      ],
      "sources": [
        {
          "label": "OpenAI: demand for frontier intelligence, methods and usage results",
          "url": "https://openai.com/index/the-demand-for-frontier-intelligence/"
        }
      ]
    },
    {
      "slug": "discovery-loop-seed-funding-research-team",
      "category": "Industry · AI Research Funding",
      "sortDate": "2026-12-02",
      "dateLabel": "December 2, 2026",
      "title": "Discovery Loop announces a $1.2 billion seed round and a 43-person research team",
      "summary": "The new company says Radical Ventures and Khosla Ventures led its funding. Its team count is a company snapshot, while claims about automated improvement loops and productivity remain early, internally reported results.",
      "image": {
        "src": "ai-news/2026-12/images/discovery-loop-official.png",
        "alt": "Discovery Loop’s official company identity.",
        "caption": "Source: Discovery Loop. Official company identity; funding, team size and technical claims are attributed to its December 2 announcement."
      },
      "content": [
        {
          "type": "paragraph",
          "text": "Discovery Loop announced a 1.2-billion-dollar seed round on December 2, financing a new company focused on AI research and automated improvement. Radical Ventures and Khosla Ventures led the round. The company lists additional institutional and individual investors and says its team has grown to forty-three people since its founding in August. It does not disclose a valuation in the announcement."
        },
        {
          "type": "paragraph",
          "text": "The funding date should be kept separate from later reports that repeat the news. The company’s post was published on December 2, making the financing a Wednesday event. Its current headcount is also a stock of employees at that point, not a claim that forty-three people were hired on announcement day."
        },
        {
          "type": "heading",
          "text": "Funding a research process before a broad product release"
        },
        {
          "type": "paragraph",
          "text": "Discovery Loop describes a combination of research, engineering and automated experimentation. The announcement says its systems have completed thousands of improvement loops and reports large internal productivity gains. It does not supply enough public evaluation detail to independently establish that those gains transfer across research tasks or other organizations."
        },
        {
          "type": "paragraph",
          "text": "An improvement loop can include proposing a change, running an experiment, measuring a result and deciding what to try next. The scientific value depends on the quality of the objective and evaluation, not simply how many loops run. A system can optimize a narrow test without making a general scientific advance, so published methods and external replication will be important evidence."
        },
        {
          "type": "paragraph",
          "text": "The company says it is working with a small group of organizations and has early results. That is different from a generally available product with a documented service level. The announcement does not establish that outside customers can immediately reproduce the internal workflow or its claimed productivity improvements."
        },
        {
          "type": "heading",
          "text": "Team growth is not a market-wide hiring measure"
        },
        {
          "type": "paragraph",
          "text": "The forty-three-person team provides a concrete picture of one funded organization. It does not establish a broader rate of AI hiring, and the release’s account of interviewing candidates is not a count of jobs filled. Investment can support recruiting and computing resources, but committed funding should not be treated as already incurred expenditure."
        },
        {
          "type": "paragraph",
          "text": "Discovery Loop describes itself as a public benefit corporation. That is a corporate form and stated mission framework, rather than evidence that the company operates as a nonprofit or that its research outcomes will automatically be public."
        },
        {
          "type": "paragraph",
          "text": "The unusually large seed round makes the company worth tracking as a new research organization. The next substantive milestones are inspectable technical results, clearer product access and evidence of useful performance outside its own team. For now, the verified development is the financing announcement and the company’s disclosed organization, with its technical claims kept separate from independent validation."
        }
      ],
      "sources": [
        {
          "label": "Discovery Loop: December 2 seed-round announcement",
          "url": "https://www.discoveryloop.com/blog/our-seed-round/"
        }
      ]
    },
    {
      "slug": "eight-technology-companies-post-quantum-transition-statement",
      "category": "Policy · Cybersecurity",
      "sortDate": "2026-12-02",
      "dateLabel": "December 2, 2026",
      "title": "Eight technology companies jointly urge faster adoption of standardized post-quantum cryptography",
      "summary": "Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle endorse government migration guidance. The short statement is a coordinated policy position, with no new cryptographic standard, implementation deadline or demonstrated attack.",
      "image": {
        "src": "ai-news/2026-12/images/post-quantum-statement-official.svg",
        "alt": "OpenAI’s official identity as a publisher of the joint statement.",
        "caption": "Source: OpenAI. Official publisher identity; the statement is jointly attributed to all eight named companies."
      },
      "content": [
        {
          "type": "paragraph",
          "text": "Eight technology companies issued a joint statement on December 2 supporting a faster transition to standardized post-quantum cryptography. Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle endorse United States government guidance urging organizations to move to the algorithms in the National Institute of Standards and Technology’s post-quantum standards. They also say they are working to support implementation across the internet."
        },
        {
          "type": "paragraph",
          "text": "The announcement is a coordinated public position. It does not introduce a new algorithm, establish a universal migration deadline or report that current encrypted systems have been compromised. Its brevity also limits what can be inferred about the companies’ individual deployment schedules, resources or customer commitments."
        },
        {
          "type": "heading",
          "text": "A transition recommendation rather than a new security result"
        },
        {
          "type": "paragraph",
          "text": "The statement arrives after public discussion of new AI-assisted lattice mathematics and CIRG’s November 30 assessment. Those are separate events with separate evidence. Monday’s assessment addresses what particular papers imply for current cryptographic parameters. Wednesday’s joint statement supports continuing and accelerating the migration to standardized post-quantum systems."
        },
        {
          "type": "paragraph",
          "text": "The distinction is important because a research result can concern an asymptotic algorithm without yielding a practical attack, while an organization can still have sound reasons to prepare for future quantum capabilities. Endorsing a transition does not require claiming that a deployed standard was broken that week."
        },
        {
          "type": "heading",
          "text": "Implementation remains a separate body of work"
        },
        {
          "type": "paragraph",
          "text": "Changing cryptography involves identifying dependencies, choosing supported implementations and coordinating updates across systems and suppliers. The joint text does not supply an inventory, a complete implementation plan or evidence that every signatory has finished that work. Nor does naming a standard prove that a particular deployment uses it correctly."
        },
        {
          "type": "paragraph",
          "text": "The concrete development is that eight major providers have placed their names behind the same migration guidance. That may help customers interpret the direction of industry support, but the statement should be read within its actual scope. Organization-specific progress and technical compatibility need to be assessed from the relevant implementation documentation and subsequent disclosures."
        }
      ],
      "sources": [
        {
          "label": "OpenAI: December 2 joint statement and named signatories",
          "url": "https://openai.com/index/joint-statement-post-quantum-cryptography/"
        },
        {
          "label": "Anthropic: parallel publication of the joint statement",
          "url": "https://www.anthropic.com/news/joint-statement-post-quantum-cryptography"
        },
        {
          "label": "CIRG: separate November 30 technical assessment",
          "url": "https://cirg.org/statements/1/"
        }
      ]
    },
    {
      "slug": "salesforce-openai-plugin-beta-expanded-partnership",
      "category": "Industry · Enterprise Agents",
      "sortDate": "2026-12-02",
      "dateLabel": "December 2, 2026",
      "title": "Salesforce and OpenAI expand their partnership with a beta plugin for customer workflows",
      "summary": "The plugin connects ChatGPT with Sales Cloud, Marketing Cloud and Revenue Cloud under existing permissions and administrator controls. Planned voice features and company-wide employee rollout commitments have separate status.",
      "image": {
        "src": "ai-news/2026-12/images/salesforce-openai-source.png",
        "alt": "OpenAI’s official Salesforce partnership illustration.",
        "caption": "Source: OpenAI. Publisher-provided partnership artwork; the enhanced Salesforce plugin is in beta."
      },
      "content": [
        {
          "type": "paragraph",
          "text": "Salesforce and OpenAI announced an expanded partnership on December 2, including an enhanced Salesforce plugin in beta for ChatGPT. The integration connects Sales Cloud, Marketing Cloud and Revenue Cloud, allowing eligible users to retrieve information and take supported actions while working in ChatGPT. Existing Salesforce permissions and organizational administrator controls remain part of the access model."
        },
        {
          "type": "paragraph",
          "text": "The new beta broadens the connection between an assistant and business records. A request may involve looking up an opportunity, preparing an update or carrying out a supported workflow. These actions have different consequences from generating a draft answer, so the announcement’s permission and review boundaries matter alongside the list of connected products."
        },
        {
          "type": "heading",
          "text": "Business context does not remove access controls"
        },
        {
          "type": "paragraph",
          "text": "The plugin is intended to bring customer context into an agent’s work without requiring users to switch repeatedly between applications. The resulting answer or action still depends on the records the user is authorized to access. An integration should not be interpreted as making every Salesforce record visible to every ChatGPT user."
        },
        {
          "type": "paragraph",
          "text": "Write actions also need to remain distinguishable from retrieval. Reading a record can supply context; changing it affects the underlying business system. The release describes administrator controls and review around those workflows. Its beta status means support and behavior may evolve as customers test the integration."
        },
        {
          "type": "paragraph",
          "text": "The companies also describe expanding ChatGPT Enterprise and Codex across Salesforce’s workforce. This is a rollout commitment, rather than an independently measured increase in employee output. The announcement does not provide a controlled evaluation of productivity, quality or staffing effects from the broader deployment."
        },
        {
          "type": "heading",
          "text": "Voice and adjacent products have their own timelines"
        },
        {
          "type": "paragraph",
          "text": "The partnership includes planned voice experiences for Slack and customer-facing workflows. Future voice capabilities should not be listed as already available simply because they are announced alongside the plugin beta. Existing features in other Salesforce businesses are also background, rather than proof that every planned integration has shipped."
        },
        {
          "type": "paragraph",
          "text": "Tableau has a separate plugin and its own product roadmap. Keeping that separate avoids implying that all analytics capabilities are included in the enhanced Salesforce plugin. Similarly, the companies’ broader security collaboration and partner programs are different workstreams from a customer’s immediate access to the beta."
        },
        {
          "type": "paragraph",
          "text": "The practical development is a closer connection between a widely used assistant and operational customer data. Its value will depend on whether users can complete appropriate tasks with accurate context, clear approvals and a reviewable record of changes. The partnership expands the route to those workflows, while leaving their actual quality and organizational effects to be established through deployment evidence."
        }
      ],
      "sources": [
        {
          "label": "OpenAI: December 2 Salesforce partnership and plugin beta",
          "url": "https://openai.com/index/expanding-our-salesforce-partnership/"
        }
      ]
    },
    {
      "slug": "amazon-ergo-open-weight-bedrock-release",
      "category": "Industry · Open Models",
      "sortDate": "2026-12-01",
      "dateLabel": "December 1, 2026",
      "title": "Amazon launches Ergo open weights and Bedrock access, with Turbo in limited preview",
      "summary": "Ergo-1.0 is a 1.1-trillion-parameter mixture-of-experts model with 55 billion active parameters per token. Standard Bedrock access and downloadable weights launch now; the faster Turbo configuration has separate preview status.",
      "image": {
        "src": "ai-news/2026-12/images/amazon-ergo-source.jpg",
        "alt": "Amazon’s official Ergo model-release artwork.",
        "caption": "Source: Amazon/AWS. Release artwork; speed and price figures are provider-reported and configuration-specific."
      },
      "content": [
        {
          "type": "paragraph",
          "text": "Amazon launched Ergo-1.0 on December 1 as an open-weight model for coding and agentic work. The Bedrock model card lists 1.1 trillion total parameters, with fifty-five billion active for each token, a one-million-token context window and up to 131,072 output tokens. Customers can use it through Bedrock or download the weights for self-hosting and customization under Amazon’s model-specific terms."
        },
        {
          "type": "paragraph",
          "text": "The date is established by the release and model card, even though one AWS announcement URL contains a November path. A URL folder is not a publication timestamp. Similarly, later commentary about the architecture does not move the launch into December 2."
        },
        {
          "type": "heading",
          "text": "Standard access and Turbo have different status"
        },
        {
          "type": "paragraph",
          "text": "AWS reports standard Bedrock generation above four hundred output tokens per second. Its Global cross-Region standard pricing is one dollar per million input tokens and three dollars per million output tokens. The US geographic profile has different listed prices. Those token rates and prices do not by themselves establish the cost of completing a task, which also depends on prompt size, reasoning, repeated attempts and tool execution."
        },
        {
          "type": "paragraph",
          "text": "A Turbo configuration is reported to reach 2,200 output tokens per second, but enters limited preview with pricing to be announced. It should not be treated as the default generally available configuration. The provider’s comparative task-speed and cost results also come from its chosen evaluations and operating conditions, rather than a universal ranking of coding systems."
        },
        {
          "type": "heading",
          "text": "Open weights still require a deployment plan"
        },
        {
          "type": "paragraph",
          "text": "The Bedrock card specifies text input and output, streaming and client-side tool use. Its large context window is a capacity limit, not a guarantee that every detail in a million-token input will be handled reliably. Open weights allow independent deployment, while the scale of this model creates different hardware requirements from a small local coding assistant."
        },
        {
          "type": "paragraph",
          "text": "Bedrock access uses US geographic or Global cross-Region inference profiles; in-Region inference is not supported. That distinction matters to organizations evaluating routing and residency. A service advertised in a source region should not automatically be described as executing entirely within that region. Self-hosting follows a separate operational arrangement."
        },
        {
          "type": "paragraph",
          "text": "AWS presents Ergo within a broader set of model routing, spending and agent infrastructure announcements. Those surrounding services have their own availability and controls. A model capable of proposing tool calls still needs a system that grants permissions, executes actions and checks results."
        },
        {
          "type": "paragraph",
          "text": "For developers, the immediate change is another downloadable model and managed serving option for extended coding workflows. The most useful comparison will measure completed work at an acceptable quality level, including retries and tool time. The release’s throughput numbers are useful inputs to that evaluation, rather than a substitute for it."
        }
      ],
      "sources": [
        {
          "label": "AWS: re:Invent model and agent announcements",
          "url": "https://aws.amazon.com/blogs/aws/aws-builds-for-more-ambitious-agents/"
        },
        {
          "label": "AWS: Ergo availability announcement, posted December 1",
          "url": "https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-ergo-open-weight-foundation-model-amazon-bedrock/"
        },
        {
          "label": "Amazon Bedrock: Ergo-1.0 model card",
          "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html"
        }
      ]
    },
    {
      "slug": "ai2-dr-tulu2-local-search-training",
      "category": "Research · Research Agents",
      "sortDate": "2026-12-01",
      "dateLabel": "December 1, 2026",
      "title": "DR Tulu 2 trains a research agent in local search environments before testing it on the web",
      "summary": "Ai2’s open 4B agent uses DR-Anything to construct questions, verifiers and simulated search environments. The report’s large search-latency reduction concerns the retrieval step during training, rather than the entire training run.",
      "image": {
        "src": "ai-news/2026-12/images/dr-tulu2-source.png",
        "alt": "Ai2’s diagram of DR-Anything constructing training questions and local search environments.",
        "caption": "Source: Ai2 DR Tulu 2 release. Research workflow diagram; comparisons concern the report’s specified environments and benchmarks."
      },
      "content": [
        {
          "type": "paragraph",
          "text": "Ai2 released DR Tulu 2 on December 1, an open deep-research agent trained to search for evidence and combine it into answers. The four-billion-parameter model starts from Qwen3.5-4B and is trained with reinforcement learning in locally served search environments. Ai2 also releases the DR-Anything framework used to build those environments, together with model weights and supporting infrastructure."
        },
        {
          "type": "paragraph",
          "text": "The research addresses a bottleneck in agent training. Repeated live search can incur fees, rate limits, changing results and long waits. A local collection is easier to control, but it may also make training unrealistically easy if it contains only the documents needed to answer each question. The paper tests how to construct a local environment that still teaches useful search behavior."
        },
        {
          "type": "heading",
          "text": "Questions, evidence and distractors are built together"
        },
        {
          "type": "paragraph",
          "text": "DR-Anything begins with a document collection and seed entities or queries. An agent searches that collection, gathers supporting facts and writes questions with reference answers or evaluation rubrics. The environment then adds plausible distracting documents and retrieval behavior so the trainee must locate relevant evidence rather than simply read an answer supplied in advance."
        },
        {
          "type": "paragraph",
          "text": "The reported training sequence covers general web information, science and finance. In controlled comparisons, the authors train agents on the same questions using either local or live search, then evaluate them on the live web. The local setup transfers well in these tested settings. That does not establish an absence of simulation gaps for every domain, retrieval system or future web environment."
        },
        {
          "type": "paragraph",
          "text": "Ai2 reports reducing search wait time from 186 seconds to 0.8 seconds in its measured setup. This is roughly a 233-fold improvement in that component, not a 233-fold reduction in total model-training time. The paper separately reports training throughput and search-cost comparisons, whose assumptions should be kept attached to them."
        },
        {
          "type": "heading",
          "text": "Better retrieval behavior is still bounded by evidence"
        },
        {
          "type": "paragraph",
          "text": "The agent leads the evaluated open-agent comparisons on nine of ten benchmarks and improves substantially over its starting model. Those are developer-run results with particular tool access and evaluation settings. Some much larger models remain stronger, and a benchmark average does not establish dependable performance on every research request."
        },
        {
          "type": "paragraph",
          "text": "An important analysis compares the agent with and without search. Its larger gains when tools are available support the interpretation that training improved evidence-seeking behavior rather than merely adding memorized answers. That remains a result within the report’s test design."
        },
        {
          "type": "paragraph",
          "text": "The release makes it possible for other researchers to inspect and adapt both the model and its training environments. In practice, a research agent still needs to preserve source provenance, check that retrieved documents support its claims and communicate gaps. Efficient training expands the experiments that can be attempted; it does not remove those requirements from the resulting research workflow."
        }
      ],
      "sources": [
        {
          "label": "Ai2: December 1 DR Tulu 2 release",
          "url": "https://huggingface.co/blog/allenai/dr-tulu2"
        },
        {
          "label": "DR Tulu 2: complete technical report",
          "url": "https://arxiv.org/pdf/2612.02821"
        }
      ]
    },
    {
      "slug": "openai-aws-reinvent-cyber-deployment-partnership",
      "category": "Industry · Enterprise AI",
      "sortDate": "2026-12-01",
      "dateLabel": "December 1, 2026",
      "title": "OpenAI and AWS expand cyber access and deployment services at re:Invent",
      "summary": "The partnership adds eligible cybersecurity models, a conditional credit program and joint deployment work. GPT-6.2-Cyber is listed as coming soon, while the credit pool and customer limits have explicit eligibility and expiry conditions.",
      "image": {
        "src": "ai-news/2026-12/images/openai-aws-source.png",
        "alt": "OpenAI’s official artwork for its AWS re:Invent partnership announcement.",
        "caption": "Source: OpenAI. Publisher-provided partnership artwork; announced services have individual eligibility and availability conditions."
      },
      "content": [
        {
          "type": "paragraph",
          "text": "OpenAI and AWS announced an expanded partnership on December 1 covering cybersecurity tools, enterprise deployment and dedicated infrastructure. The announcement adds model access through AWS’s security offerings, a credit program for eligible organizations and joint engineering support. These initiatives sit alongside an existing commercial relationship rather than representing the first availability of OpenAI products through AWS."
        },
        {
          "type": "paragraph",
          "text": "Availability differs across the announcement. OpenAI lists GPT-6-Cyber in Daybreak Red and GPT-6 Sol and Luna in Daybreak Blue for eligible customers. GPT-6.2-Cyber is described as coming soon. The latter should not be reported as an already available December 1 product simply because it appears in the same release."
        },
        {
          "type": "heading",
          "text": "Credits have a defined scope"
        },
        {
          "type": "paragraph",
          "text": "The companies describe up to twenty-five million dollars in combined cybersecurity credits for eligible organizations providing essential services. The program caps credits at fifty thousand dollars per eligible customer and says they expire on March 31, 2027. A maximum program amount is not evidence that the entire sum has already been awarded or spent."
        },
        {
          "type": "paragraph",
          "text": "The security workflow also connects findings to remediation. AWS Continuum supplies context about systems and issues, while Codex can help review and propose changes. The announcement describes controls and review around deployment. Finding a vulnerability, generating a patch and verifying that the patched system is secure remain different steps."
        },
        {
          "type": "heading",
          "text": "Deployment support extends beyond model access"
        },
        {
          "type": "paragraph",
          "text": "OpenAI and AWS plan to combine forward-deployed engineering work with the OpenAI Deployment Company to help customers build in their own environments. The focus is implementation: connecting models to data, adapting workflows and meeting organizational requirements. This is a service expansion, rather than evidence of a specified number of new jobs or completed customer deployments."
        },
        {
          "type": "paragraph",
          "text": "The release also discusses AI factories designed for dedicated customer environments and additional managed-agent capabilities. These arrangements have their own planning, infrastructure and access conditions. They should not be collapsed into a claim that every AWS customer can immediately run the same models on premises."
        },
        {
          "type": "paragraph",
          "text": "The companies’ earlier ChatGPT Enterprise marketplace arrangement is background to the announcement, not a new December 1 event. Keeping that distinction avoids repeating an older launch as fresh news during a busy conference week."
        },
        {
          "type": "paragraph",
          "text": "For organizations evaluating the partnership, the concrete questions are which models they qualify to access, what the credit terms cover and which parts of deployment remain their responsibility. The expansion broadens the route from buying model access to implementing systems and responding to security findings. It does not itself demonstrate that an organization has achieved a particular security or productivity outcome."
        }
      ],
      "sources": [
        {
          "label": "OpenAI: December 1 AWS partnership announcement",
          "url": "https://openai.com/index/openai-aws-reinvent-2026/"
        }
      ]
    },
    {
      "slug": "profluent-design-studio-research-preview",
      "category": "Research · Protein Engineering",
      "sortDate": "2026-12-01",
      "dateLabel": "December 1, 2026",
      "title": "Profluent opens a research preview of Design Studio for laboratory-guided protein optimization",
      "summary": "The service combines protein-design models with experimental feedback. Its new preprint reports tests across six protein families; favorable laboratory properties are not evidence that a designed molecule is a better treatment in people.",
      "image": {
        "src": "ai-news/2026-12/images/profluent-design-studio-source.png",
        "alt": "Page 3 of Profluent’s optimization preprint, showing its experimental-feedback workflow.",
        "caption": "Source: Profluent optimization preprint, page 3. Published research workflow and experiments, rather than a clinical result."
      },
      "content": [
        {
          "type": "paragraph",
          "text": "Profluent launched Design Studio in research preview on December 1, offering scientists an interface for designing and optimizing proteins. Researchers can describe a goal, supply sequences and, where available, upload measurements from previous variants. The service proposes a workflow for review and can use subsequent laboratory results to adapt the underlying models. Access is by request during the preview, rather than unrestricted general availability."
        },
        {
          "type": "paragraph",
          "text": "The release is accompanied by a preprint on learning from one round of experimental feedback. The company reports testing six protein families, including enzymes, antibodies and gene-editing components. Those experiments supply evidence about specified molecular properties and assays. They do not establish a general success rate across proteins or clinical effectiveness. The preprint covers thirteen optimization tasks and puts the full two-round process at twelve to eighteen weeks, including gene synthesis and experiments. Its selected comparisons do not replace a controlled assessment of every alternative protein-engineering method."
        },
        {
          "type": "heading",
          "text": "Experimental measurements guide the next round"
        },
        {
          "type": "paragraph",
          "text": "The workflow starts from an improved, unreleased version of Profluent’s ProGen models. Laboratory measurements then guide post-training through the company’s multi-objective STOMP method. The practical question is whether the next set of proposed sequences improves the properties a scientist can measure without sacrificing other important properties."
        },
        {
          "type": "paragraph",
          "text": "That differs from generating an interesting sequence and stopping there. A proposed design must still be manufactured, measured and interpreted, and the quality of the feedback depends on the assay. A campaign aimed at binding, stability or expression does not automatically measure toxicity, specificity in the body or the requirements of manufacturing at scale."
        },
        {
          "type": "paragraph",
          "text": "The company compares its campaigns with previously engineered proteins and reports improvements across its selected families after two design rounds. These are the developer’s experiments and comparisons. Matching or exceeding a laboratory reference is narrower than demonstrating that the same result will transfer to a new protein, a new assay or an independent laboratory."
        },
        {
          "type": "heading",
          "text": "A research preview, with important biological boundaries"
        },
        {
          "type": "paragraph",
          "text": "In particular, the release’s comparison with approved antibody drugs concerns measured binding and developability properties. It should not be described as proof that an experimental antibody is a clinically superior medicine. Drug development requires additional evidence on function, exposure, safety and outcomes that is outside a molecular optimization benchmark."
        },
        {
          "type": "paragraph",
          "text": "Design Studio accepts several starting points: an existing protein sequence, a sequence with a table of measured variants, or sequences from a protein family. The company says the preview includes credits for teams requesting access. These are service-access terms; they do not turn the underlying unreleased model into an open-weight release."
        },
        {
          "type": "paragraph",
          "text": "The contribution to watch is whether external teams can use laboratory feedback to make useful progress on their own campaigns. The preview makes the company’s internal design workflow available to a wider research audience. Its scientific claims remain tied to the reported experiments, while broader therapeutic or industrial applications require further validation."
        }
      ],
      "sources": [
        {
          "label": "Profluent: December 1 Design Studio announcement",
          "url": "https://profluent.bio/media/profluent-launches-design-studio-an-autopilot-for-protein-engineering"
        },
        {
          "label": "Profluent: complete issuer release via Business Wire",
          "url": "https://www.businesswire.com/news/home/20261201924737/en/Profluent-Launches-Design-Studio-an-Autopilot-for-Protein-Engineering"
        },
        {
          "label": "Profluent: optimization preprint",
          "url": "https://www.profluent.bio/2026-optimization-preprint"
        }
      ]
    },
    {
      "slug": "aws-greenlight-agent-policy-preview",
      "category": "Industry · Agent Governance",
      "sortDate": "2026-12-01",
      "dateLabel": "December 1, 2026",
      "title": "AWS Greenlight enters preview to draft, check and deploy agent policies",
      "summary": "The service uses automated reasoning to examine approved rules, then deploys them for enforcement outside the model. Its guarantees depend on the modeled tools, sessions and assumptions, rather than proving that an agent’s entire business task is safe.",
      "image": {
        "src": "ai-news/2026-12/images/aws-greenlight-source.png",
        "alt": "AWS’s official Greenlight agent-policy illustration.",
        "caption": "Source: Amazon/AWS. Product illustration; policy verification has stated assumptions and preview limitations."
      },
      "content": [
        {
          "type": "paragraph",
          "text": "AWS introduced Greenlight in preview on December 1, a service for turning business procedures into policies governing an AI agent’s actions. It can draft rules from written sources and recorded tool calls, check them with automated reasoning and deploy an approved policy set. The intended separation is between a model proposing an action and an external policy engine deciding whether that action may run."
        },
        {
          "type": "paragraph",
          "text": "The preview is available through Kiro and plugins for Claude Code and Codex, with policies deployed to Amazon Bedrock AgentCore Gateway or Strands Box. AWS lists seven supported regions. Preview status matters: the service and its terms can change, and the announcement is not a claim that every agent framework is automatically covered."
        },
        {
          "type": "heading",
          "text": "Verification applies to an explicit model of the rules"
        },
        {
          "type": "paragraph",
          "text": "The documentation distinguishes several checks. Validation compares policies with tool schemas. Simulation replays recorded actions. Analysis looks for conflicts, unreachable tools and ineffective rules. Property checks ask whether a sequence of modeled calls can violate a specified requirement. These answer different questions and should not be combined into a single unqualified claim of safety."
        },
        {
          "type": "paragraph",
          "text": "For example, a business might require manager approval before a refund above a threshold. A policy can depend on whether an approval call occurred earlier in the same session. Automated reasoning then checks possible call sequences within its formal assumptions. If the real workflow, identity or tool semantics differ from those assumptions, the result may not cover the actual risk."
        },
        {
          "type": "paragraph",
          "text": "The documentation includes outcomes such as verified, verified under assumptions, not verified and inconclusive. This is more specific than saying the service proves that an agent will always behave as intended. A correct formal rule can still encode an incomplete business requirement, and a missing tool or action path can sit outside its scope."
        },
        {
          "type": "heading",
          "text": "Approved policies are enforced separately"
        },
        {
          "type": "paragraph",
          "text": "Greenlight writes policies in Dogwood, an open policy language extending Cedar. It asks for approval before changing the gateway or sandbox policy set. The gateway or Strands Box performs enforcement, allowing the agent to keep operating under the deployed rules even if Greenlight itself is unavailable."
        },
        {
          "type": "paragraph",
          "text": "The service also distinguishes logging from enforcement. A rule observed in a log-only mode does not block an action. Moving to enforcement can affect other requests through the same gateway, so the documentation describes warnings and explicit review of proposed changes."
        },
        {
          "type": "paragraph",
          "text": "The announcement adds a concrete mechanism for inspecting and controlling tool authority as agents take on longer tasks. Its usefulness will depend on how accurately teams specify requirements, model the surrounding system and maintain policies as tools change. External checks can constrain an agent’s actions; they do not eliminate the need to evaluate its answers, the business process or the policy assumptions."
        }
      ],
      "sources": [
        {
          "label": "AWS: December 1 Greenlight preview announcement",
          "url": "https://aws.amazon.com/about-aws/whats-new/2026/12/aws-greenlight-preview/"
        },
        {
          "label": "AWS: Greenlight concepts, checks and enforcement documentation",
          "url": "https://docs.aws.amazon.com/greenlight/latest/userguide/what-is-greenlight.html"
        }
      ]
    }
  ]
};
