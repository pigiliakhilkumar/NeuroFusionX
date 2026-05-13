import { db } from "../api/queries/connection";
import {
  diseases, genes, drugs, pathways, biomarkers,
  brainRegions, publications, datasets, knowledgeGraph,
} from "./schema";

async function seed() {
  console.log("Seeding NeuroFusionX database...");

  for (const d of [
    {
      name: "Alzheimer's Disease", slug: "alzheimers-disease", category: "Neurodegenerative",
      description: "A progressive neurodegenerative disease that destroys memory and other important mental functions.",
      molecularMechanisms: "Amyloid-beta plaques, neurofibrillary tangles, synaptic dysfunction, neuroinflammation.",
      symptoms: JSON.stringify(["Memory loss", "Cognitive decline", "Behavioral changes", "Language problems", "Disorientation"]),
      associatedGenes: JSON.stringify(["APP", "PSEN1", "PSEN2", "APOE", "TREM2", "CLU", "PICALM"]),
      biomarkers: JSON.stringify(["A-beta-42", "Tau protein", "p-Tau-181", "Neurofilament light"]),
      drugs: JSON.stringify(["Donepezil", "Memantine", "Aduhelm", "Lecanemab"]),
      prevalence: "55 million worldwide", researchTrend: "rising",
    },
    {
      name: "Parkinson's Disease", slug: "parkinsons-disease", category: "Neurodegenerative",
      description: "A progressive disorder of the nervous system affecting movement.",
      molecularMechanisms: "Dopaminergic neuron loss, Lewy bodies, alpha-synuclein aggregation, mitochondrial dysfunction.",
      symptoms: JSON.stringify(["Tremor", "Bradykinesia", "Muscle rigidity", "Postural instability", "Depression"]),
      associatedGenes: JSON.stringify(["SNCA", "LRRK2", "PARK7", "PINK1", "PRKN", "GBA"]),
      biomarkers: JSON.stringify(["Alpha-synuclein", "DJ-1", "Urine metabolomics"]),
      drugs: JSON.stringify(["Levodopa", "Ropinirole", "Pramipexole", "MAO-B inhibitors"]),
      prevalence: "10 million worldwide", researchTrend: "rising",
    },
    {
      name: "Glioblastoma Multiforme", slug: "glioblastoma", category: "Brain Tumor",
      description: "The most aggressive type of brain cancer developing from astrocytes.",
      molecularMechanisms: "EGFR amplification, IDH mutation, MGMT methylation, TP53 mutations.",
      symptoms: JSON.stringify(["Headaches", "Seizures", "Cognitive changes", "Motor weakness", "Vision changes"]),
      associatedGenes: JSON.stringify(["EGFR", "TP53", "IDH1", "PTEN", "MGMT", "TERT"]),
      biomarkers: JSON.stringify(["MGMT methylation", "IDH mutation", "EGFRvIII"]),
      drugs: JSON.stringify(["Temozolomide", "Bevacizumab", "Lomustine", "Tumor Treating Fields"]),
      prevalence: "3.2 per 100,000", researchTrend: "rising",
    },
    {
      name: "Epilepsy", slug: "epilepsy", category: "Seizure Disorder",
      description: "Chronic neurological disorder with recurrent, unprovoked seizures.",
      molecularMechanisms: "Ion channel dysfunction, synaptic imbalance, GABAergic dysfunction.",
      symptoms: JSON.stringify(["Seizures", "Temporary confusion", "Staring spells", "Uncontrollable movements"]),
      associatedGenes: JSON.stringify(["SCN1A", "KCNQ2", "GABRA1", "DEPDC5", "ALG13"]),
      biomarkers: JSON.stringify(["Interictal EEG", "Neuroimaging", "Genetic panels"]),
      drugs: JSON.stringify(["Levetiracetam", "Lamotrigine", "Valproate", "Carbamazepine"]),
      prevalence: "50 million worldwide", researchTrend: "stable",
    },
    {
      name: "Migraine", slug: "migraine", category: "Headache Disorder",
      description: "Complex neurological condition with recurrent severe headaches.",
      molecularMechanisms: "Cortical spreading depression, trigeminovascular activation, CGRP signaling.",
      symptoms: JSON.stringify(["Severe headache", "Nausea", "Photophobia", "Phonophobia", "Aura"]),
      associatedGenes: JSON.stringify(["TRPM8", "TGFBR2", "PHACTR1", "MEF2D", "ASTN2"]),
      biomarkers: JSON.stringify(["CGRP levels", "PACAP-38", "sVCAM-1"]),
      drugs: JSON.stringify(["Sumatriptan", "CGRP inhibitors", "Propranolol", "Topiramate"]),
      prevalence: "1 billion worldwide", researchTrend: "rising",
    },
    {
      name: "Multiple Sclerosis", slug: "multiple-sclerosis", category: "Autoimmune",
      description: "Autoimmune disease affecting the brain and spinal cord.",
      molecularMechanisms: "Demyelination, axonal degeneration, immune dysregulation.",
      symptoms: JSON.stringify(["Fatigue", "Numbness", "Muscle weakness", "Balance problems", "Vision loss"]),
      associatedGenes: JSON.stringify(["HLA-DRB1", "IL2RA", "IL7R", "CLEC16A", "EVI5"]),
      biomarkers: JSON.stringify(["Oligoclonal bands", "Neurofilament light", "Gd+ MRI lesions"]),
      drugs: JSON.stringify(["Ocrelizumab", "Natalizumab", "Fingolimod", "Dimethyl fumarate"]),
      prevalence: "2.8 million worldwide", researchTrend: "stable",
    },
    {
      name: "Autism Spectrum Disorder", slug: "autism-spectrum-disorder", category: "Neurodevelopmental",
      description: "Developmental disorder affecting communication and behavior.",
      molecularMechanisms: "Synaptic dysfunction, connectivity alterations, excitation/inhibition imbalance.",
      symptoms: JSON.stringify(["Social challenges", "Repetitive behaviors", "Sensory sensitivities", "Communication difficulties"]),
      associatedGenes: JSON.stringify(["SHANK3", "NLGN3", "NRXN1", "CHD8", "SCN2A", "ADNP"]),
      biomarkers: JSON.stringify(["Early behavioral markers", "Eye tracking", "EEG patterns"]),
      drugs: JSON.stringify(["Risperidone", "Aripiprazole", "Melatonin", "STX209"]),
      prevalence: "1 in 36 children (US)", researchTrend: "rising",
    },
    {
      name: "Depression (Major Depressive Disorder)", slug: "major-depressive-disorder", category: "Mood Disorder",
      description: "Common medical illness causing sadness and loss of interest.",
      molecularMechanisms: "Monoamine depletion, HPA axis dysregulation, neuroinflammation, BDNF reduction.",
      symptoms: JSON.stringify(["Persistent sadness", "Loss of interest", "Sleep changes", "Fatigue", "Suicidal thoughts"]),
      associatedGenes: JSON.stringify(["SLC6A4", "BDNF", "5HTR2A", "COMT", "FKBP5", "CRHR1"]),
      biomarkers: JSON.stringify(["BDNF levels", "Cortisol awakening response", "Inflammatory markers"]),
      drugs: JSON.stringify(["Sertraline", "Escitalopram", "Ketamine", "Bupropion"]),
      prevalence: "280 million worldwide", researchTrend: "rising",
    },
    {
      name: "Schizophrenia", slug: "schizophrenia", category: "Psychotic Disorder",
      description: "Serious mental disorder with hallucinations and delusions.",
      molecularMechanisms: "Dopamine dysregulation, glutamate hypofunction, synaptic pruning abnormalities.",
      symptoms: JSON.stringify(["Hallucinations", "Delusions", "Disorganized thinking", "Negative symptoms", "Cognitive impairment"]),
      associatedGenes: JSON.stringify(["DRD2", "COMT", "ZNF804A", "TCF4", "C4", "NRG1"]),
      biomarkers: JSON.stringify(["P50 suppression", "Mismatch negativity", "Polygenic risk score"]),
      drugs: JSON.stringify(["Risperidone", "Olanzapine", "Clozapine", "Aripiprazole"]),
      prevalence: "24 million worldwide", researchTrend: "stable",
    },
    {
      name: "Huntington's Disease", slug: "huntingtons-disease", category: "Neurodegenerative",
      description: "Inherited disease causing progressive nerve cell breakdown.",
      molecularMechanisms: "HTT CAG repeat expansion, huntingtin protein aggregation, excitotoxicity.",
      symptoms: JSON.stringify(["Chorea", "Cognitive decline", "Psychiatric symptoms", "Motor dysfunction"]),
      associatedGenes: JSON.stringify(["HTT", "HAP1", "GRIK2", "TCERG1"]),
      biomarkers: JSON.stringify(["CAG repeat length", "Neurofilament light", "mHTT in CSF"]),
      drugs: JSON.stringify(["Tetrabenazine", "Deutetrabenazine", "Antipsychotics", "AMT-130"]),
      prevalence: "5-10 per 100,000", researchTrend: "rising",
    },
  ]) {
    await db.insert(diseases).values(d);
  }
  console.log("Seeded 10 diseases");

  for (const g of [
    { symbol: "APP", name: "Amyloid Precursor Protein", chromosome: "21", startPosition: 27269986, endPosition: 27374013, strand: "+", description: "Cell surface receptor cleaved to form amyloid-beta peptides.", function: "Neuronal development, synaptic plasticity", associatedDiseases: JSON.stringify(["Alzheimer's Disease"]), expressionRegions: JSON.stringify(["Hippocampus", "Cortex"]), pathways: JSON.stringify(["Alzheimer's disease", "PI3K-Akt signaling"]) },
    { symbol: "PSEN1", name: "Presenilin 1", chromosome: "14", startPosition: 73136527, endPosition: 73223691, strand: "-", description: "Catalytic subunit of gamma-secretase complex.", function: "Proteolysis, Notch signaling", associatedDiseases: JSON.stringify(["Alzheimer's Disease"]), expressionRegions: JSON.stringify(["Hippocampus", "Cortex"]), pathways: JSON.stringify(["Notch signaling", "Alzheimer's disease"]) },
    { symbol: "MAPT", name: "Microtubule Associated Protein Tau", chromosome: "17", startPosition: 44044799, endPosition: 44200311, strand: "+", description: "Promotes microtubule assembly. Central to tauopathies.", function: "Microtubule stabilization, axonal transport", associatedDiseases: JSON.stringify(["Alzheimer's Disease", "Frontotemporal Dementia"]), expressionRegions: JSON.stringify(["Entorhinal cortex", "Hippocampus"]), pathways: JSON.stringify(["MAPK signaling"]) },
    { symbol: "SNCA", name: "Synuclein Alpha", chromosome: "4", startPosition: 89828184, endPosition: 89898203, strand: "-", description: "Major component of Lewy bodies in Parkinson's.", function: "Synaptic vesicle trafficking, dopamine regulation", associatedDiseases: JSON.stringify(["Parkinson's Disease"]), expressionRegions: JSON.stringify(["Substantia nigra", "Cortex"]), pathways: JSON.stringify(["Synaptic vesicle cycle"]) },
    { symbol: "LRRK2", name: "Leucine Rich Repeat Kinase 2", chromosome: "12", startPosition: 40199034, endPosition: 40369287, strand: "+", description: "Most common genetic cause of familial Parkinson's.", function: "Kinase activity, autophagy", associatedDiseases: JSON.stringify(["Parkinson's Disease"]), expressionRegions: JSON.stringify(["Striatum", "Substantia nigra"]), pathways: JSON.stringify(["mTOR signaling", "Autophagy"]) },
    { symbol: "HTT", name: "Huntingtin", chromosome: "4", startPosition: 3074682, endPosition: 3243960, strand: "-", description: "Large scaffolding protein for vesicle trafficking.", function: "Transcriptional regulation, axonal transport", associatedDiseases: JSON.stringify(["Huntington's Disease"]), expressionRegions: JSON.stringify(["Striatum", "Cortex"]), pathways: JSON.stringify(["Apoptosis", "BDNF signaling"]) },
    { symbol: "EGFR", name: "Epidermal Growth Factor Receptor", chromosome: "7", startPosition: 55019021, endPosition: 55211628, strand: "-", description: "Receptor tyrosine kinase mutated in glioblastoma.", function: "Cell proliferation, survival, angiogenesis", associatedDiseases: JSON.stringify(["Glioblastoma"]), expressionRegions: JSON.stringify(["Neural stem cells", "Astrocytes"]), pathways: JSON.stringify(["PI3K-Akt", "MAPK/ERK"]) },
    { symbol: "BDNF", name: "Brain Derived Neurotrophic Factor", chromosome: "11", startPosition: 27677710, endPosition: 27743605, strand: "-", description: "Key regulator of synaptic plasticity and neuronal survival.", function: "Neuronal survival, synaptic plasticity", associatedDiseases: JSON.stringify(["Depression", "Alzheimer's Disease"]), expressionRegions: JSON.stringify(["Hippocampus", "Cortex"]), pathways: JSON.stringify(["Neurotrophin signaling"]) },
    { symbol: "COMT", name: "Catechol-O-Methyltransferase", chromosome: "22", startPosition: 19947912, endPosition: 19957501, strand: "+", description: "Degrades catecholamines including dopamine.", function: "Dopamine metabolism", associatedDiseases: JSON.stringify(["Schizophrenia", "Depression", "ADHD"]), expressionRegions: JSON.stringify(["Prefrontal cortex", "Striatum"]), pathways: JSON.stringify(["Dopaminergic synapse"]) },
    { symbol: "SLC6A4", name: "Serotonin Transporter", chromosome: "17", startPosition: 30196531, endPosition: 30229920, strand: "+", description: "Responsible for serotonin reuptake. Target of SSRIs.", function: "Serotonin reuptake, mood regulation", associatedDiseases: JSON.stringify(["Depression", "Anxiety"]), expressionRegions: JSON.stringify(["Raphe nuclei", "Hippocampus"]), pathways: JSON.stringify(["Serotonergic synapse"]) },
  ]) {
    await db.insert(genes).values(g);
  }
  console.log("Seeded 10 genes");

  for (const d of [
    { name: "Donepezil", drugBankId: "DB00843", description: "Reversible acetylcholinesterase inhibitor for Alzheimer's.", mechanism: "Inhibits acetylcholinesterase.", targets: JSON.stringify(["ACHE"]), indications: JSON.stringify(["Alzheimer's Disease"]), phase: "Approved", admet: JSON.stringify({ absorption: "Well absorbed orally", metabolism: "CYP2D6, CYP3A4" }), molecularFormula: "C24H29NO3", molecularWeight: 379.49 },
    { name: "Memantine", drugBankId: "DB01043", description: "NMDA receptor antagonist for Alzheimer's.", mechanism: "Blocks NMDA receptor-mediated excitotoxicity.", targets: JSON.stringify(["GRIN1", "GRIN2B"]), indications: JSON.stringify(["Alzheimer's Disease"]), phase: "Approved", admet: JSON.stringify({ absorption: "Good oral bioavailability", metabolism: "Minimal" }), molecularFormula: "C12H21N", molecularWeight: 179.3 },
    { name: "Levodopa", drugBankId: "DB01235", description: "Dopamine precursor, gold standard for Parkinson's.", mechanism: "Converted to dopamine in the brain.", targets: JSON.stringify(["DDC"]), indications: JSON.stringify(["Parkinson's Disease"]), phase: "Approved", admet: JSON.stringify({ absorption: "Active transport", metabolism: "Peripheral DDC, COMT" }), molecularFormula: "C9H11NO4", molecularWeight: 197.19 },
    { name: "Lecanemab", drugBankId: "DB16655", description: "Monoclonal antibody targeting amyloid-beta protofibrils.", mechanism: "Binds and clears amyloid-beta.", targets: JSON.stringify(["APP"]), indications: JSON.stringify(["Alzheimer's Disease"]), phase: "Approved (2023)", admet: JSON.stringify({ absorption: "IV infusion", metabolism: "Reticuloendothelial" }), molecularFormula: "N/A", molecularWeight: 150000 },
    { name: "Temozolomide", drugBankId: "DB00853", description: "Oral alkylating agent for glioblastoma.", mechanism: "Methylates DNA at O6 and N7 positions.", targets: JSON.stringify(["DNA"]), indications: JSON.stringify(["Glioblastoma"]), phase: "Approved", admet: JSON.stringify({ absorption: "Rapid", metabolism: "Spontaneous hydrolysis" }), molecularFormula: "C6H6N6O2", molecularWeight: 194.15 },
    { name: "Ocrelizumab", drugBankId: "DB11904", description: "Humanized anti-CD20 monoclonal antibody for MS.", mechanism: "Depletes CD20+ B cells.", targets: JSON.stringify(["MS4A1"]), indications: JSON.stringify(["Multiple Sclerosis"]), phase: "Approved", admet: JSON.stringify({ absorption: "IV infusion", metabolism: "Proteolysis" }), molecularFormula: "N/A", molecularWeight: 145000 },
    { name: "Ketamine", drugBankId: "DB01221", description: "NMDA antagonist for rapid-acting antidepressant.", mechanism: "Blocks NMDA receptors, induces synaptic plasticity.", targets: JSON.stringify(["GRIN1", "GRIN2A"]), indications: JSON.stringify(["Depression", "Anesthesia"]), phase: "Approved", admet: JSON.stringify({ absorption: "IV, IN", metabolism: "CYP2B6" }), molecularFormula: "C13H16ClNO", molecularWeight: 237.73 },
    { name: "Erenumab", drugBankId: "DB14039", description: "Monoclonal antibody targeting CGRP receptor.", mechanism: "Blocks CGRP receptor signaling.", targets: JSON.stringify(["CALCRL"]), indications: JSON.stringify(["Migraine"]), phase: "Approved", admet: JSON.stringify({ absorption: "SC injection", metabolism: "Proteolysis" }), molecularFormula: "N/A", molecularWeight: 150000 },
  ]) {
    await db.insert(drugs).values(d);
  }
  console.log("Seeded 8 drugs");

  for (const p of [
    { name: "Alzheimer's Disease Pathway", keggId: "hsa05010", description: "Amyloid-beta processing, tau phosphorylation, neuronal death.", genesInvolved: JSON.stringify(["APP", "PSEN1", "MAPT", "BACE1", "GSK3B"]), diseases: JSON.stringify(["Alzheimer's Disease"]), category: "Neurodegeneration" },
    { name: "Dopaminergic Synapse", keggId: "hsa04728", description: "Dopamine neurotransmission pathway.", genesInvolved: JSON.stringify(["TH", "DDC", "DRD1", "DRD2", "SLC6A3", "COMT"]), diseases: JSON.stringify(["Parkinson's Disease", "Schizophrenia"]), category: "Neurotransmission" },
    { name: "PI3K-Akt Signaling", keggId: "hsa04151", description: "Cell survival, growth, metabolism. Dysregulated in brain tumors.", genesInvolved: JSON.stringify(["PIK3CA", "AKT1", "PTEN", "MTOR", "EGFR"]), diseases: JSON.stringify(["Glioblastoma", "Alzheimer's"]), category: "Cell Signaling" },
    { name: "Serotonergic Synapse", keggId: "hsa04726", description: "Serotonin neurotransmission pathway.", genesInvolved: JSON.stringify(["TPH2", "SLC6A4", "HTR1A", "HTR2A", "MAOA"]), diseases: JSON.stringify(["Depression", "Anxiety"]), category: "Neurotransmission" },
    { name: "Neurotrophin Signaling", keggId: "hsa04722", description: "Neurotrophin-mediated neuronal survival and plasticity.", genesInvolved: JSON.stringify(["BDNF", "NGF", "NTRK2", "NTRK1", "SHC1"]), diseases: JSON.stringify(["Depression", "Alzheimer's"]), category: "Development" },
    { name: "Notch Signaling", keggId: "hsa04330", description: "Cell fate determination, neurogenesis, gliogenesis.", genesInvolved: JSON.stringify(["NOTCH1", "DLL1", "JAG1", "PSEN1", "HES1"]), diseases: JSON.stringify(["Alzheimer's"]), category: "Development" },
  ]) {
    await db.insert(pathways).values(p);
  }
  console.log("Seeded 6 pathways");

  for (const b of [
    { name: "Amyloid-beta 42 (CSF)", type: "protein", associatedDisease: "Alzheimer's Disease", sensitivity: 0.88, specificity: 0.90, auc: 0.93, sampleType: "Cerebrospinal fluid", clinicalUtility: "Diagnostic", references: JSON.stringify(["Mattsson et al., 2009", "Jack et al., 2018"]) },
    { name: "Phospho-Tau 181 (CSF)", type: "protein", associatedDisease: "Alzheimer's Disease", sensitivity: 0.91, specificity: 0.87, auc: 0.95, sampleType: "Cerebrospinal fluid", clinicalUtility: "Diagnostic", references: JSON.stringify(["Blennow et al., 2010"]) },
    { name: "Alpha-synuclein (CSF)", type: "protein", associatedDisease: "Parkinson's Disease", sensitivity: 0.78, specificity: 0.82, auc: 0.85, sampleType: "Cerebrospinal fluid", clinicalUtility: "Research", references: JSON.stringify(["Mollenhauer et al., 2011"]) },
    { name: "Neurofilament Light Chain", type: "protein", associatedDisease: "Multiple Sclerosis", sensitivity: 0.85, specificity: 0.80, auc: 0.88, sampleType: "Serum/CSF", clinicalUtility: "Prognostic", references: JSON.stringify(["Khalil et al., 2018"]) },
    { name: "MGMT Methylation", type: "gene", associatedDisease: "Glioblastoma", sensitivity: 0.70, specificity: 0.95, auc: 0.90, sampleType: "Tumor tissue", clinicalUtility: "Predictive", references: JSON.stringify(["Hegi et al., 2005"]) },
    { name: "CGRP", type: "protein", associatedDisease: "Migraine", sensitivity: 0.75, specificity: 0.78, auc: 0.80, sampleType: "Serum", clinicalUtility: "Therapeutic monitoring", references: JSON.stringify(["Edvinsson et al., 2018"]) },
    { name: "BDNF", type: "protein", associatedDisease: "Depression", sensitivity: 0.68, specificity: 0.72, auc: 0.74, sampleType: "Serum", clinicalUtility: "Research", references: JSON.stringify(["Sen et al., 2008"]) },
  ]) {
    await db.insert(biomarkers).values(b);
  }
  console.log("Seeded 7 biomarkers");

  for (const br of [
    { name: "Prefrontal Cortex", description: "Executive function, decision making, social behavior", functions: JSON.stringify(["Working memory", "Decision making", "Planning", "Social behavior"]), associatedDiseases: JSON.stringify(["Schizophrenia", "Depression", "ADHD"]), volume: 120.5, coordinates: JSON.stringify({ x: 0, y: 60, z: 20 }), lobe: "Frontal", hemisphere: "bilateral" },
    { name: "Hippocampus", description: "Critical for memory formation and spatial navigation", functions: JSON.stringify(["Memory consolidation", "Spatial navigation", "Learning"]), associatedDiseases: JSON.stringify(["Alzheimer's Disease", "Epilepsy", "Depression"]), volume: 6.4, coordinates: JSON.stringify({ x: 28, y: -18, z: -14 }), lobe: "Temporal", hemisphere: "bilateral" },
    { name: "Amygdala", description: "Center for emotional processing", functions: JSON.stringify(["Fear response", "Emotional memory", "Reward processing"]), associatedDiseases: JSON.stringify(["Anxiety", "PTSD", "Autism"]), volume: 1.5, coordinates: JSON.stringify({ x: 22, y: -4, z: -18 }), lobe: "Temporal", hemisphere: "bilateral" },
    { name: "Substantia Nigra", description: "Dopamine-producing region for movement control", functions: JSON.stringify(["Motor control", "Reward processing", "Learning"]), associatedDiseases: JSON.stringify(["Parkinson's Disease"]), volume: 0.5, coordinates: JSON.stringify({ x: 8, y: -20, z: -12 }), lobe: "Midbrain", hemisphere: "bilateral" },
    { name: "Cerebellum", description: "Coordination center for movement and balance", functions: JSON.stringify(["Motor coordination", "Balance", "Motor learning"]), associatedDiseases: JSON.stringify(["Ataxia", "Autism"]), volume: 145.0, coordinates: JSON.stringify({ x: 0, y: -50, z: -35 }), lobe: "Hindbrain", hemisphere: "bilateral" },
    { name: "Striatum", description: "Input nucleus of basal ganglia", functions: JSON.stringify(["Motor control", "Reward processing", "Habit formation"]), associatedDiseases: JSON.stringify(["Parkinson's Disease", "Huntington's Disease"]), volume: 12.0, coordinates: JSON.stringify({ x: 12, y: 6, z: -2 }), lobe: "Subcortical", hemisphere: "bilateral" },
    { name: "Thalamus", description: "Sensory relay station", functions: JSON.stringify(["Sensory relay", "Sleep regulation", "Consciousness"]), associatedDiseases: JSON.stringify(["Thalamic stroke", "Schizophrenia"]), volume: 8.0, coordinates: JSON.stringify({ x: 8, y: -16, z: 4 }), lobe: "Subcortical", hemisphere: "bilateral" },
    { name: "Primary Motor Cortex", description: "Executive region for voluntary movement", functions: JSON.stringify(["Voluntary movement", "Motor planning"]), associatedDiseases: JSON.stringify(["Stroke", "ALS"]), volume: 45.0, coordinates: JSON.stringify({ x: 36, y: -24, z: 58 }), lobe: "Frontal", hemisphere: "bilateral" },
    { name: "Broca's Area", description: "Speech production and language processing", functions: JSON.stringify(["Speech production", "Language comprehension"]), associatedDiseases: JSON.stringify(["Aphasia", "Autism"]), volume: 8.5, coordinates: JSON.stringify({ x: -44, y: 24, z: 20 }), lobe: "Frontal", hemisphere: "left" },
    { name: "Visual Cortex (V1)", description: "Primary visual processing area", functions: JSON.stringify(["Visual processing", "Pattern recognition"]), associatedDiseases: JSON.stringify(["Visual agnosia"]), volume: 25.0, coordinates: JSON.stringify({ x: 0, y: -80, z: 4 }), lobe: "Occipital", hemisphere: "bilateral" },
  ]) {
    await db.insert(brainRegions).values(br);
  }
  console.log("Seeded 10 brain regions");

  for (const pub of [
    { title: "Lecanemab in Early Alzheimer's Disease", authors: JSON.stringify(["van Dyck CH", "Swanson CJ", "Aisen P"]), journal: "New England Journal of Medicine", year: 2023, doi: "10.1056/NEJMoa2212948", pmid: "36449413", abstract: "Lecanemab reduced amyloid markers and resulted in less cognitive decline.", keywords: JSON.stringify(["Alzheimer's", "Lecanemab", "Amyloid"]), citations: 1847, url: "https://pubmed.ncbi.nlm.nih.gov/36449413/" },
    { title: "Aducanumab in Early Alzheimer's Disease", authors: JSON.stringify(["Haeberlein SB", "Aisen PS", "Barkhof F"]), journal: "JAMA", year: 2022, doi: "10.1001/jama.2022.13250", pmid: "35849010", abstract: "Aducanumab reduced amyloid plaque burden and slowed cognitive decline.", keywords: JSON.stringify(["Aducanumab", "Alzheimer's"]), citations: 1256, url: "https://pubmed.ncbi.nlm.nih.gov/35849010/" },
    { title: "Parkinson's Disease: A Comprehensive Review", authors: JSON.stringify(["Kalia LV", "Lang AE"]), journal: "The Lancet", year: 2015, doi: "10.1016/S0140-6736(14)61393-3", pmid: "25511829", abstract: "Comprehensive review of Parkinson's disease pathophysiology and treatment.", keywords: JSON.stringify(["Parkinson's", "Review"]), citations: 3452, url: "https://pubmed.ncbi.nlm.nih.gov/25511829/" },
    { title: "Single-Cell Transcriptomics of the Human Brain", authors: JSON.stringify(["Lake BB", "Chen S", "Sos BC"]), journal: "Science", year: 2018, doi: "10.1126/science.aat7038", pmid: "30001587", abstract: "Single-cell RNA sequencing reveals distinct brain cell types.", keywords: JSON.stringify(["Single-cell", "Transcriptomics"]), citations: 2341, url: "https://pubmed.ncbi.nlm.nih.gov/30001587/" },
    { title: "GWAS Identifies Risk Loci for Alzheimer's Disease", authors: JSON.stringify(["Kunkle BW", "Grenier-Boley B", "Sims R"]), journal: "Nature Genetics", year: 2019, doi: "10.1038/s41588-019-0358-2", pmid: "30804558", abstract: "GWAS identifies new risk loci and implicates immune mechanisms.", keywords: JSON.stringify(["GWAS", "Alzheimer's", "Genetics"]), citations: 1876, url: "https://pubmed.ncbi.nlm.nih.gov/30804558/" },
    { title: "The Role of Gut Microbiome in Parkinson's Disease", authors: JSON.stringify(["Sampson TR", "Debelius JW", "Thron T"]), journal: "Cell", year: 2016, doi: "10.1016/j.cell.2016.11.018", pmid: "27912057", abstract: "Gut microbiota regulate movement disorders in Parkinson's.", keywords: JSON.stringify(["Microbiome", "Parkinson's"]), citations: 2890, url: "https://pubmed.ncbi.nlm.nih.gov/27912057/" },
    { title: "Ketamine for Treatment-Resistant Depression", authors: JSON.stringify(["Berman RM", "Cappiello A", "Anand A"]), journal: "Biological Psychiatry", year: 2000, doi: "10.1016/S0006-3223(99)00230-9", pmid: "10686270", abstract: "First RCT showing rapid antidepressant effects of ketamine.", keywords: JSON.stringify(["Ketamine", "Depression"]), citations: 4567, url: "https://pubmed.ncbi.nlm.nih.gov/10686270/" },
  ]) {
    await db.insert(publications).values(pub);
  }
  console.log("Seeded 7 publications");

  for (const ds of [
    { title: "Allen Brain Atlas: Human Brain Microarray", description: "Microarray gene expression data from multiple brain regions.", accession: "ABA-HBM-2009", database: "Allen Institute", dataType: "rnaseq", organism: "Homo sapiens", samples: 3702, size: "2.3 GB", downloadUrl: "https://portal.brain-map.org/", metadata: JSON.stringify({ regions: 4, donors: 6 }) },
    { title: "ADNI: Alzheimer's Disease Neuroimaging Initiative", description: "Longitudinal multi-site study for Alzheimer's biomarkers.", accession: "ADNI-2023", database: "ADNI", dataType: "imaging", organism: "Homo sapiens", samples: 2400, size: "15 TB", downloadUrl: "https://adni.loni.usc.edu/", metadata: JSON.stringify({ modalities: ["MRI", "PET", "CSF"], phases: 4 }) },
    { title: "UK Biobank Brain Imaging", description: "MRI brain imaging from 50,000 UK Biobank participants.", accession: "UKB-BI-2022", database: "UK Biobank", dataType: "imaging", organism: "Homo sapiens", samples: 50000, size: "100 TB", downloadUrl: "https://www.ukbiobank.ac.uk/", metadata: JSON.stringify({ modalities: ["T1", "dMRI", "rfMRI"], fieldStrength: "3T" }) },
    { title: "PsychENCODE: Developmental Transcriptomics", description: "RNA-seq data from human brain development.", accession: "PEC-DEV-2018", database: "PsychENCODE", dataType: "rnaseq", organism: "Homo sapiens", samples: 1866, size: "8.5 GB", downloadUrl: "https://www.psychencode.org/", metadata: JSON.stringify({ regions: ["DLPFC", "HIP"], ages: "8pcw-40y" }) },
    { title: "Human Connectome Project (Young Adult)", description: "High-quality imaging and behavioral data.", accession: "HCP-1200", database: "Human Connectome Project", dataType: "imaging", organism: "Homo sapiens", samples: 1206, size: "85 TB", downloadUrl: "https://www.humanconnectome.org/", metadata: JSON.stringify({ modalities: ["T1w", "dMRI", "rfMRI"], twins: 298 }) },
    { title: "ROSMAP: Rush Memory and Aging Project", description: "Longitudinal clinical, pathological, and genomic data.", accession: "ROSMAP-2021", database: "RADC", dataType: "multiomics", organism: "Homo sapiens", samples: 3560, size: "12 GB", downloadUrl: "https://www.radc.rush.edu/", metadata: JSON.stringify({ omics: ["WGS", "RNA-seq", "Proteomics"], followUp: "25 years" }) },
  ]) {
    await db.insert(datasets).values(ds);
  }
  console.log("Seeded 6 datasets");

  for (const kg of [
    { sourceId: 1, sourceType: "disease", targetId: 1, targetType: "gene", relationType: "associated_with", strength: 0.95, evidence: JSON.stringify(["GWAS", "Mendelian randomization"]) },
    { sourceId: 1, sourceType: "disease", targetId: 2, targetType: "gene", relationType: "associated_with", strength: 0.92, evidence: JSON.stringify(["Familial studies"]) },
    { sourceId: 1, sourceType: "disease", targetId: 1, targetType: "drug", relationType: "treated_by", strength: 0.85, evidence: JSON.stringify(["Clinical trial"]) },
    { sourceId: 1, sourceType: "disease", targetId: 4, targetType: "drug", relationType: "treated_by", strength: 0.88, evidence: JSON.stringify(["Phase 3 trial"]) },
    { sourceId: 2, sourceType: "disease", targetId: 4, targetType: "gene", relationType: "associated_with", strength: 0.90, evidence: JSON.stringify(["GWAS"]) },
    { sourceId: 2, sourceType: "disease", targetId: 5, targetType: "gene", relationType: "associated_with", strength: 0.85, evidence: JSON.stringify(["Functional studies"]) },
    { sourceId: 3, sourceType: "disease", targetId: 7, targetType: "gene", relationType: "associated_with", strength: 0.88, evidence: JSON.stringify(["TCGA analysis"]) },
    { sourceId: 8, sourceType: "disease", targetId: 8, targetType: "gene", relationType: "associated_with", strength: 0.78, evidence: JSON.stringify(["Candidate gene studies"]) },
    { sourceId: 8, sourceType: "disease", targetId: 10, targetType: "gene", relationType: "associated_with", strength: 0.82, evidence: JSON.stringify(["Pharmacogenetics"]) },
    { sourceId: 9, sourceType: "disease", targetId: 9, targetType: "gene", relationType: "associated_with", strength: 0.80, evidence: JSON.stringify(["GWAS"]) },
  ]) {
    await db.insert(knowledgeGraph).values(kg);
  }
  console.log("Seeded 10 knowledge graph edges");

  console.log("Seeding complete!");
}

seed().catch(console.error);
