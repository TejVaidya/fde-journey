---
id: 2
title: RAG and data
weeks: Weeks 4-6
outcome: Build a retrieval system whose answers are cited and measurably correct, and show a customer the numbers that prove it.
lab: Pick a document domain you understand. Compare vectors only, hybrid, and hybrid plus rerank in a README table. Add citations and a "not found" path.
---
## Core concepts
- **Pipeline:** Parse, chunk, embed, index, retrieve, rerank, generate with citations.
- **Parsing:** PDFs, tables and scans are where quality is won or lost. Inspect what the parser actually outputs.
- **Chunking:** Split by structure (headings, clauses) rather than fixed size, and keep metadata such as document, section, page and date.
- **Embeddings:** Similarity is not relevance. Changing the embedding model means re-embedding everything.
- **Hybrid search:** Combine keyword search (BM25) with vectors using reciprocal rank fusion. Keywords win on IDs, codes and names.
- **Reranking:** Retrieve about 50 candidates, then rerank to the best 5 with a cross-encoder or an LLM.
- **pgvector:** HNSW versus IVFFlat indexes, metadata filters, and when a dedicated vector database is justified.
- **Query rewriting and contextual chunks:** Rewrite vague questions, and prepend a short context line to each chunk before embedding.
- **Grounded generation:** Require citations, and let the model answer "not found" when the sources do not say.
- **Access control:** Filter retrieval by what the asking user may see, before the model reads anything.

## How it fails in production
- A chunk boundary splits a clause, so the answer is only half there.
- A stale index serves last quarter's policy.
- The model answers confidently from text that is only loosely related.
- Another user's document leaks through a missing permission filter.
- Tables become word soup after parsing.

## Resources
- Anthropic API course, RAG section; Anthropic's contextual retrieval write-up.
- DeepLearning.AI RAG course; pgvector README; Ragas docs for metric definitions.
- Measure before you tune: build a 40+ question eval set first, then track recall@5, MRR, faithfulness and answer correctness.

## Lab
Pick a document domain you understand (insurance or reinsurance wordings are a good public-document choice). Compare three setups in a README table: vectors only, hybrid, hybrid plus rerank. Add citations and a "not found" path.

## Exit self-test
1. Why can a RAG system score well on faithfulness yet still give wrong answers?
2. When does BM25 beat embeddings, and how do you combine them?
3. How do you enforce per-user document permissions in retrieval?
4. You change the embedding model. What must happen next, and what do you check?
5. When would you skip RAG and put the whole document in the context window?
