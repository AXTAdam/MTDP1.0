# Full-text extraction and validation

- 01_extract_disease_and_treatment_outcomes.ipynb
- 02_extract_study_design_and_combination_therapy.ipynb
- 03_extract_music_intervention_and_session_details.ipynb
- 04_standardize_duration_frequency_and_study_period.ipynb
- 05_extract_outcome_details_and_effectiveness_evidence.ipynb
- 06_validate_design_selection_and_schedule.ipynb
- 07_validate_outcomes_disease_and_interventions.ipynb

Install the packages listed in the repository's requirements.txt. Start Jupyter in a working directory containing working.xlsx and a pdfs directory. Provide one full-text PDF named by PMID (for example, 32083083.pdf). Use a writable copy for working.xlsx. Notebooks 01–05 save results to that workbook. The two validators can also find it one directory above the current directory.

In each notebook, fill in the existing OpenAI-compatible endpoint, API key and model identifier before execution. Set the input workbook, PDF directory and sheet name in the configuration cell. Provide documents you are permitted to process with your model provider. Credentials belong in your local copy.

## Working columns

The notebooks use the field names from the extraction stage. Start with PMID, Title and Abstract for first-pass extraction. To review prior values, supply the intermediate fields used by the corresponding notebook. The final workbook includes later standardization and manual review.

| Extraction or standardization field | Published field |
| --- | --- |
| Goal/Effect on (the historical target includes a leading space) | Goal/Effect on_sort |
| Is effective | Reviewed outcome details are recorded in Goal/Effect_Detail and Effectiveness_evidence |
| Intervention Node | Intervention _Node |
| Music selection strategy | Music_ selection strategy |
| Genre Selection | Genre_Selection_Sort |
| InterventionType | Intervention_Type |
| Intervention Setting | Intervention_Setting |
| Duration_sort, Frequency_sort, Study Period_sort | Duration, Frequency, Study Period |

Review the existing skip and overwrite settings before rerunning a notebook. Notebook 04 uses the raw schedule fields to populate the standardized fields. Notebook 05 also reads existing outcome values. For a fresh extraction, start with an unpopulated set of target fields.

## Validation outputs

Notebooks 06 and 07 write a candidate workbook, an audit workbook and a JSONL response log to the working directory. The configuration cell controls the output filenames, groups, PMIDs and row limit. Use a separate working directory for a fresh validation run; the resume setting reads an existing log.
