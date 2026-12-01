# MTDP 1.0 knowledge graph

The graph links disease contexts to music intervention protocols, including their activities, providers, settings, dosage and reported outcomes. It covers 325 publications and 278 protocols. Study nodes retain the PubMed identifiers used in the [MTDP data tables](../data/).

## Load the database

The database dump was created and tested with Neo4j 2026.10.2.

1. Extract the [Data Pack](https://github.com/AXTAdam/MTDP1.0/archive/refs/heads/main.zip) and locate `knowledge_graph/neo4j.dump`.
2. In Neo4j Desktop, create a new local instance for MTDP using version 2026.10.2. Keep the instance stopped while loading the dump.
3. Open a terminal in the new instance's home directory (the folder containing `bin` and `conf`). Run the command for your operating system. Replace the example path with the directory containing `neo4j.dump`.

   **Windows PowerShell**

   ```powershell
   .\bin\neo4j-admin.bat database load neo4j --from-path="C:\path\to\knowledge_graph"
   ```

   **macOS or Linux**

   ```sh
   ./bin/neo4j-admin database load neo4j --from-path="/path/to/knowledge_graph"
   ```

   If Desktop has already initialized the empty `neo4j` database in this new instance, append `--overwrite-destination=true` to replace that empty database.

4. Start the instance. In Neo4j Query, connect to the `neo4j` database and run each statement in [example_queries.cypher](example_queries.cypher) separately. Select the graph view for the two Figure 4 examples.

## Example queries

| Query | Expected result |
| --- | --- |
| Graph size | 2,614 nodes, 9 node types, 7,965 relationships and 35 relationship types. |
| Figure 4b. From disease to intervention | The childhood anxiety study (PMID 23705344) links to a music therapy protocol, its musical activities, provider, setting and dosage. Separate dosage nodes identify the children's music sessions and parent training. |
| Figure 4c. From intervention to disease | Three protocols combine singing and improvisation, involve a music therapist and take place in an outpatient or clinic setting. Anxiety disorder (PMID 23705344) and chronic pain (PMID 31750726) are treatment targets. Parkinson's disease (PMID 10845352) describes the study population. |

`TREATS` records the intended treatment target. `USED_IN_POPULATION_WITH` records a condition present in the study population. Treatment outcomes are recorded separately.
