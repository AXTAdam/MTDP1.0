// Graph size and schema counts.
CALL () { MATCH (n) RETURN count(n) AS nodes, count(DISTINCT labels(n)[0]) AS nodeTypes }
CALL () { MATCH ()-[r]->() RETURN count(r) AS relationships, count(DISTINCT type(r)) AS relationshipTypes }
RETURN nodes, nodeTypes, relationships, relationshipTypes;

// Figure 4b. Retrieve the treatment protocol for childhood anxiety disorder in PMID 23705344.
MATCH treatment = (d:Disease)<-[:TREATS]-(p:InterventionProtocol {pmid:'23705344'})
MATCH evidence = (s:Study)-[:EVALUATES]->(p)
MATCH design = (p)-[:HAS_PRIMARY_TYPE|HAS_COMPONENT|DELIVERED_IN|DELIVERED_BY|COMBINED_WITH|HAS_DOSAGE|HAS_RESULT]->(feature)
RETURN treatment, design, evidence;

// Figure 4c. Find disease contexts for protocols combining singing and improvisation with a music therapist in an outpatient or clinic setting.
MATCH singing = (p:InterventionProtocol)-[:HAS_COMPONENT|HAS_PRIMARY_TYPE]->(:InterventionType {name:'Singing'})
MATCH improv = (p)-[:HAS_COMPONENT|HAS_PRIMARY_TYPE]->(:InterventionType {name:'Improvisation'})
MATCH provider = (p)-[:DELIVERED_BY]->(:Delivery {name:'Music therapist'})
MATCH setting = (p)-[:DELIVERED_IN]->(:Delivery {name:'outpatient_or_clinic'})
MATCH clinical = (p)-[:TREATS|USED_IN_POPULATION_WITH]->(d:Disease)
RETURN singing, improv, provider, setting, clinical;
