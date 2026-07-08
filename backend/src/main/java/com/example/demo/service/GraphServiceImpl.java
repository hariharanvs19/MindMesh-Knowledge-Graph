package com.example.demo.service;


import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;


import com.example.demo.dto.GraphDto;
import com.example.demo.entity.KnowledgeGraph;
import com.example.demo.exception.BusinessValidationException;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.KnowledgeGraphRepository;



@Service
public class GraphServiceImpl implements GraphService {


    private final KnowledgeGraphRepository graphRepository;



    public GraphServiceImpl(
            KnowledgeGraphRepository graphRepository) {

        this.graphRepository = graphRepository;
    }




    @Override
    public KnowledgeGraph createGraph(
            KnowledgeGraph graph) {


        if (graph.getOwner() != null &&
                graphRepository.existsByOwner_IdAndTitleIgnoreCase(
                        graph.getOwner().getId(),
                        graph.getTitle())) {


            throw new BusinessValidationException(
                    "Graph title already exists.");

        }


        return graphRepository.save(graph);
    }





    @Override
    public KnowledgeGraph updateGraph(
            Long id,
            GraphDto dto) {


        KnowledgeGraph graph =
                graphRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(id));



        graph.setTitle(dto.getTitle());

        graph.setDescription(dto.getDescription());

        graph.setDomain(dto.getDomain());

        graph.setIsPublic(dto.isPublic());



        return graphRepository.save(graph);

    }





    @Override
    public String deleteGraph(Long id) {


        KnowledgeGraph graph =
                graphRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(id));



        graphRepository.delete(graph);



        return "KnowledgeGraph deleted successfully.";

    }






    @Override
    public Optional<KnowledgeGraph> getGraphById(
            Long id) {


        return graphRepository.findById(id);

    }






    @Override
    public Page<KnowledgeGraph> getAllGraphs(
            Pageable pageable) {


        return graphRepository.findAll(pageable);

    }







    @Override
    public Page<KnowledgeGraph> getPublicGraphs(
            Pageable pageable) {


        return graphRepository.findByIsPublicTrue(pageable);

    }







    @Override
    public Page<KnowledgeGraph> getMyGraphs(
            Long ownerId,
            Pageable pageable) {


        return graphRepository.findByOwner_Id(
                ownerId,
                pageable);

    }







    @Override
    public Page<KnowledgeGraph> searchGraphs(
            Pageable pageable) {


        return graphRepository.findAll(pageable);

    }

}