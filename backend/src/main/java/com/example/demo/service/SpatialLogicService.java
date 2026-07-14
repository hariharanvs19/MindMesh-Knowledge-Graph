package com.example.demo.service;

import com.example.demo.entity.ConceptNode;
import com.example.demo.repository.ConceptNodeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class SpatialLogicService {

    private final ConceptNodeRepository nodeRepository;

    public SpatialLogicService(ConceptNodeRepository nodeRepository) {
        this.nodeRepository = nodeRepository;
    }

    @Transactional
    public void validateAndOffsetNodes(Long graphId) {
        List<ConceptNode> nodes = nodeRepository.findAllByGraphId(graphId);
        double threshold = 10.0;
        double offset = 15.0;

        for (int i = 0; i < nodes.size(); i++) {
            ConceptNode first = nodes.get(i);
            for (int j = i + 1; j < nodes.size(); j++) {
                ConceptNode second = nodes.get(j);

                double dx = first.getxCoordinate() - second.getxCoordinate();
                double dy = first.getyCoordinate() - second.getyCoordinate();
                double distance = Math.sqrt((dx * dx) + (dy * dy));

                if (distance < threshold) {
                    second.setxCoordinate(second.getxCoordinate() + offset);
                    second.setyCoordinate(second.getyCoordinate() + offset);
                    nodeRepository.save(second);
                }
            }
        }
    }
}
