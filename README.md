# Music Therapy Knowledge Database

We provide the public data tables, figure previews, and LLM-assisted extraction notebooks for a music therapy knowledge database project.
 ![Figure 4](figures/preview/Figure4.PNG) 
## Repository Contents

- [Data](data/) contains MTDP1.0.xlsx and eight tables keyed by PubMed ID.
- The [MTDP knowledge graph](knowledge_graph/) includes a Neo4j database and example queries for exploring disease contexts and music intervention designs.
- [Notebooks](code/LLM_Extraction/) cover full-text extraction, schedule standardization and field validation.
- [Website](website/) contains the MTDP web application and its public JSON data.
- [Figures](figures/) contains manuscript figure previews and source-resolution files.

## Data

The final workbook contains 325 publications and 41 fields. Download the [Data Pack](https://github.com/AXTAdam/MTDP1.0/archive/refs/heads/main.zip) and open the data folder. The [data inventory](data/README.md) lists the workbooks.

## Extraction and Validation

Install the packages in requirements.txt and open the [notebook guide](code/LLM_Extraction/README.md) for input, model and output settings. The public workbooks include manual review against the source publications.

## Figure Preview


| Figure | Preview |
| --- | --- |
| Figure 1 | ![Figure 5](figures/preview/Figure5.PNG) |
| Figure 2 | ![Figure 6](figures/preview/Figure6.PNG) |
| Figure 3 | ![Figure 7](figures/preview/Figure7.PNG) |
| Figure 4 | ![Figure 8](figures/preview/Figure8.PNG) |


## Recommended Citation

Please cite the related manuscript when using this dataset or code. Update this section with the final paper citation after publication.

## License

This repository is licensed under the Creative Commons Attribution 4.0 International License (CC BY 4.0), unless otherwise stated.

The data tables, figures, and accompanying extraction notebooks may be reused with appropriate attribution. See `LICENSE` for details.

## Contact
For technical questions please open issue, or contact:
- Zhichuan Xu <zhichuanxu2001@163.com>
