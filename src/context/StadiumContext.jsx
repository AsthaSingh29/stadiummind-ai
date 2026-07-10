import React, { createContext, useContext, useState, useEffect } from 'react';

const StadiumContext = createContext();

export const useStadium = () => useContext(StadiumContext);

export const StadiumProvider = ({ children }) => {
  // Global Telemetry State
  const [visitorsCount, setVisitorsCount] = useState(42350);
  const [parkingOccupancy, setParkingOccupancy] = useState(72);
  const [averageWaitTime, setAverageWaitTime] = useState(6);
  const [emergencyLevel, setEmergencyLevel] = useState(0); // 0: Safe, 1: Warning, 2: Critical SOS
  const [airQuality, setAirQuality] = useState('Good');
  const [powerUsage, setPowerUsage] = useState(72);
  const [waterLevel, setWaterLevel] = useState(88);
  const [solarGeneration, setSolarGeneration] = useState(340);
  const [evChargingCount, setEvChargingCount] = useState(42);
  const [simulationSpeed, setSimulationSpeed] = useState(1); // 0 (paused), 1x, 2x, 5x
  const [activeTab, setActiveTab] = useState('home');
  const [systemLogs, setSystemLogs] = useState([
    { id: 1, time: '12:04:10', type: 'info', message: 'Stadium OS initialized. Version 2.0.26' },
    { id: 2, time: '12:05:22', type: 'info', message: 'Solar array synchronization active.' },
    { id: 3, time: '12:10:45', type: 'warning', message: 'Concession Stand #4 high temperature detected' }
  ]);

  // Gates State
  const [gates, setGates] = useState([
    { id: 'A', name: 'Gate A', crowd: 80, status: 'Open', staff: 15, waitTime: 12 },
    { id: 'B', name: 'Gate B', crowd: 40, status: 'Open', staff: 12, waitTime: 5 },
    { id: 'C', name: 'Gate C', crowd: 15, status: 'Open', staff: 10, waitTime: 2 },
    { id: 'D', name: 'Gate D', crowd: 95, status: 'Closed', staff: 0, waitTime: 45 }
  ]);

  // Accessibility States
  const [accessibility, setAccessibility] = useState({
    contrast: false,
    deuteranopia: false,
    protanopia: false,
    tritanopia: false,
    largeFont: false,
    speechReader: false,
    seniorMode: false
  });

  // Multilingual announcements
  const [announcements, setAnnouncements] = useState([
    { id: 1, text: 'Welcome to StadiumMind AI. Check your app for gate wait times.', time: '12:15' },
    { id: 2, text: 'Gate D is temporarily closed. Please redirect to Gate C.', time: '12:20' }
  ]);

  // Volunteer Tasks
  const [volunteerTasks, setVolunteerTasks] = useState([
    { id: 1, zone: 'Section B', task: 'Direct crowd to alternative washroom', status: 'Pending', volunteers: 2 },
    { id: 2, zone: 'Gate D', task: 'Redirect arriving fans to Gate C', status: 'In Progress', volunteers: 4 },
    { id: 3, zone: 'Concession Area 2', task: 'Assist wheelchair user at counter 5', status: 'Completed', volunteers: 1 }
  ]);

  // Live Alert Triggered by Operations or AI
  const [activeAlert, setActiveAlert] = useState(null);

  // Simulation Clock Tick Effect
  useEffect(() => {
    if (simulationSpeed === 0) return;

    const interval = setInterval(() => {
      // Fluctuate visitor count
      setVisitorsCount(prev => {
        const change = Math.floor(Math.random() * 11) - 5; // -5 to +5
        const next = prev + change * simulationSpeed;
        return next > 45000 ? 45000 : next < 40000 ? 40000 : next;
      });

      // Fluctuate parking
      setParkingOccupancy(prev => {
        if (Math.random() > 0.8) {
          const change = Math.random() > 0.5 ? 1 : -1;
          const next = prev + change;
          return next > 100 ? 100 : next < 0 ? 0 : next;
        }
        return prev;
      });

      // Fluctuate solar and power
      setSolarGeneration(prev => {
        const change = Math.floor(Math.random() * 5) - 2;
        return Math.max(100, Math.min(500, prev + change));
      });

      setPowerUsage(prev => {
        const change = Math.floor(Math.random() * 3) - 1;
        return Math.max(50, Math.min(95, prev + change));
      });

      // Auto-trigger clean logs sometimes
      if (Math.random() > 0.95) {
        const time = new Date().toLocaleTimeString();
        const types = ['info', 'warning'];
        const randomType = types[Math.floor(Math.random() * types.length)];
        const messages = [
          'Metro Shuttle Transit Line 1 running standard route.',
          'Sustainability carbon savings surpassed 4,200kg today.',
          'Gate B ticket scanners reporting optimal data throughput.',
          'EV Chargers Station 3 reports full capacity charge completion.',
          'Security perimeter sensors active and report secure state.'
        ];
        const randomMsg = messages[Math.floor(Math.random() * messages.length)];
        setSystemLogs(prev => [
          { id: Date.now(), time, type: randomType, message: randomMsg },
          ...prev.slice(0, 49) // Keep last 50 logs
        ]);
      }
    }, 2000 / simulationSpeed);

    return () => clearInterval(interval);
  }, [simulationSpeed]);

  const addLog = (message, type = 'info') => {
    const time = new Date().toLocaleTimeString();
    setSystemLogs(prev => [{ id: Date.now(), time, type, message }, ...prev]);
  };

  const triggerSOS = (type) => {
    setEmergencyLevel(2);
    const alertMsg = `CRITICAL SOS: ${type.toUpperCase()} ALERT ACTIVE IN SECTOR B! EVACUATION PATHS GENERATED!`;
    setActiveAlert({
      id: Date.now(),
      type: 'critical',
      message: alertMsg,
      timestamp: new Date().toLocaleTimeString()
    });
    addLog(alertMsg, 'error');
  };

  const resetEmergency = () => {
    setEmergencyLevel(0);
    setActiveAlert(null);
    addLog('All systems clear. Emergency state deactivated.', 'info');
  };

  return (
    <StadiumContext.Provider value={{
      visitorsCount, setVisitorsCount,
      parkingOccupancy, setParkingOccupancy,
      averageWaitTime, setAverageWaitTime,
      emergencyLevel, setEmergencyLevel,
      airQuality, setAirQuality,
      powerUsage, setPowerUsage,
      waterLevel, setWaterLevel,
      solarGeneration, setSolarGeneration,
      evChargingCount, setEvChargingCount,
      simulationSpeed, setSimulationSpeed,
      activeTab, setActiveTab,
      systemLogs, setSystemLogs, addLog,
      gates, setGates,
      accessibility, setAccessibility,
      announcements, setAnnouncements,
      volunteerTasks, setVolunteerTasks,
      activeAlert, setActiveAlert,
      triggerSOS, resetEmergency
    }}>
      {children}
    </StadiumContext.Provider>
  );
};
