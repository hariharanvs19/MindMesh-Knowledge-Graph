package com.example.demo.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.entity.ConceptNode;
import com.example.demo.repository.ConceptNodeRepository;

@Service
public class SpatialLogicService {

    private final ConceptNodeRepository conceptNodeRepository;

    public SpatialLogicService(ConceptNodeRepository conceptNodeRepository) {
        this.conceptNodeRepository = conceptNodeRepository;
    }

    public void validateAndOffsetNodes(Long graphId) {

        List<ConceptNode> nodes =
                conceptNodeRepository.findAllByGraphId(graphId);

        double thresholdDistance = 10.0;
        double offset = 15.0;

        for (int i = 0; i < nodes.size(); i++) {

            ConceptNode firstNode = nodes.get(i);

            for (int j = i + 1; j < nodes.size(); j++) {

                ConceptNode secondNode = nodes.get(j);

                double x1 = firstNode.getXCoordinate();
                double y1 = firstNode.getYCoordinate();

                double x2 = secondNode.getXCoordinate();
                double y2 = secondNode.getYCoordinate();

                double distance = Math.sqrt(
                        Math.pow(x1 - x2, 2)
                      + Math.pow(y1 - y2, 2));

                if (distance < thresholdDistance) {

                    secondNode.setXCoordinate(x2 + offset);
                    secondNode.setYCoordinate(y2 + offset);

                    conceptNodeRepository.save(secondNode);
                }
            }
        }
    }
}