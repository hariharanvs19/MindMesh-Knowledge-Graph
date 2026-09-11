import api from "./api";

const ACTIVITY_KEY = "mindmesh_activity_logs";

const getStoredActivities = () => {
  try {
    const raw = localStorage.getItem(ACTIVITY_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // Ignore error
  }
  return [
    {
      id: 1,
      type: "CREATE",
      targetTitle: "Deep Learning Foundations",
      ownerId: 1,
      ownerUsername: "jane_doe",
      timestamp: new Date(Date.now() - 1800000).toISOString(),
    },
    {
      id: 2,
      type: "UPDATE",
      targetTitle: "Cognitive Knowledge Mesh",
      ownerId: 2,
      ownerUsername: "architect_test",
      timestamp: new Date(Date.now() - 7200000).toISOString(),
    },
  ];
};

const saveStoredActivities = (activities) => {
  try {
    localStorage.setItem(ACTIVITY_KEY, JSON.stringify(activities));
  } catch {
    // Ignore error
  }
};

const activityService = {
  getActivities: async () => {
    try {
      const response = await api.get("/activity");
      if (Array.isArray(response.data) && response.data.length > 0) {
        return response.data;
      }
    } catch {
      // Return stored activity
    }
    return getStoredActivities();
  },

  logActivity: (type, targetTitle, ownerId, ownerUsername) => {
    const newActivity = {
      id: Date.now(),
      type,
      targetTitle,
      ownerId: ownerId || null,
      ownerUsername: ownerUsername || "Current User",
      timestamp: new Date().toISOString(),
    };

    const current = getStoredActivities();
    const updated = [newActivity, ...current].slice(0, 50);
    saveStoredActivities(updated);

    // Also attempt backend call if supported
    api.post("/activity", newActivity).catch(() => {});

    return newActivity;
  },
};

export default activityService;
