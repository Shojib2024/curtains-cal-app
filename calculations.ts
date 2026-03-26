// Calculation engine for curtains business

export interface FabricCalculation {
  windowWidth: number;
  windowDrop: number;
  fullness: number;
  fabricWidth: number;
  isDoubleWidth: boolean;
  panelsNeeded: number;
  fabricLengthNeeded: number;
  totalFabricNeeded: number;
}

export interface MotorizationCalculation {
  windowWidth: number;
  isDoubleTrack: boolean;
  trackLength: number;
  motorCount: number;
  remoteType: 'single' | 'multi';
}

export interface MeasurementData {
  projectName: string;
  clientName: string;
  roomName: string;
  roomReference: string;
  windowWidth: number;
  windowDrop: number;
  openingType: '1-way' | '2-way';
  curtainType: 'curtains' | 'sheer' | 'both';
  mounting: 'ceiling' | 'wall';
  style: 'American' | 'wave' | 'pencil' | 'eyelet';
  fullness: number;
  fabricWidth: number;
  isDoubleWidth: boolean;
  isMotorized: boolean;
}

export function calculateFabric(data: {
  windowWidth: number;
  windowDrop: number;
  fullness: number;
  fabricWidth: number;
  isDoubleWidth: boolean;
  curtainType: 'curtains' | 'sheer' | 'both';
}): FabricCalculation {
  const { windowWidth, windowDrop, fullness, fabricWidth, isDoubleWidth, curtainType } = data;

  // Calculate panels needed
  let panelsNeeded = 0;
  if (isDoubleWidth) {
    // Double width fabric doesn't need panel calculation
    panelsNeeded = 1;
  } else {
    // Single width: multiply window width by fullness, then divide by fabric width
    const fabricRequired = windowWidth * fullness;
    panelsNeeded = Math.ceil(fabricRequired / fabricWidth);
  }

  // Calculate total fabric needed
  const fabricLengthNeeded = windowDrop;
  const totalFabricNeeded = panelsNeeded * fabricLengthNeeded;

  // If both curtains and sheer, double the calculation
  const multiplier = curtainType === 'both' ? 2 : 1;

  return {
    windowWidth,
    windowDrop,
    fullness,
    fabricWidth,
    isDoubleWidth,
    panelsNeeded: panelsNeeded * multiplier,
    fabricLengthNeeded,
    totalFabricNeeded: totalFabricNeeded * multiplier,
  };
}

export function calculateMotorization(data: {
  windowWidth: number;
  openingType: '1-way' | '2-way';
  curtainType: 'curtains' | 'sheer' | 'both';
}): MotorizationCalculation {
  const { windowWidth, openingType, curtainType } = data;

  // Track length equals window width
  let trackLength = windowWidth;

  // If 2-way opening or both curtains and sheer, double track
  const isDoubleTrack = openingType === '2-way' || curtainType === 'both';
  if (isDoubleTrack) {
    trackLength = windowWidth * 2;
  }

  // Motor count: 1 motor per curtain
  let motorCount = 1;
  if (openingType === '2-way') {
    motorCount = 2;
  }
  if (curtainType === 'both') {
    motorCount = motorCount * 2;
  }

  // Remote type: multi-channel if multiple motors
  const remoteType: 'single' | 'multi' = motorCount > 1 ? 'multi' : 'single';

  return {
    windowWidth,
    isDoubleTrack,
    trackLength,
    motorCount,
    remoteType,
  };
}

export function formatMeasurement(data: MeasurementData, fabric: FabricCalculation, motorization: MotorizationCalculation): string {
  const lines = [
    '='.repeat(60),
    'CURTAIN CALC - STITCHING SHEET',
    '='.repeat(60),
    '',
    'PROJECT INFORMATION',
    '-'.repeat(60),
    `Project Name: ${data.projectName}`,
    `Client Name: ${data.clientName}`,
    `Room: ${data.roomName}`,
    `Reference: ${data.roomReference}`,
    '',
    'WINDOW SPECIFICATIONS',
    '-'.repeat(60),
    `Window Width: ${data.windowWidth} cm`,
    `Window Drop/Height: ${data.windowDrop} cm`,
    `Opening Type: ${data.openingType === '1-way' ? 'One Way' : 'Two Way'}`,
    `Curtain Type: ${data.curtainType === 'both' ? 'Curtains & Sheer' : data.curtainType.charAt(0).toUpperCase() + data.curtainType.slice(1)}`,
    `Mounting: ${data.mounting === 'ceiling' ? 'From Ceiling' : 'From Wall'}`,
    `Style: ${data.style}`,
    '',
    'FABRIC CALCULATIONS',
    '-'.repeat(60),
    `Fullness Multiplier: ${data.fullness}x`,
    `Fabric Width: ${data.fabricWidth} cm (${data.isDoubleWidth ? 'Double Width' : 'Single Width'})`,
    `Panels Needed: ${fabric.panelsNeeded}`,
    `Fabric Length per Panel: ${fabric.fabricLengthNeeded} cm`,
    `Total Fabric Needed: ${fabric.totalFabricNeeded} cm (${(fabric.totalFabricNeeded / 100).toFixed(2)} meters)`,
    '',
  ];

  if (data.isMotorized) {
    lines.push('MOTORIZATION DETAILS');
    lines.push('-'.repeat(60));
    lines.push(`Track Length: ${motorization.trackLength} cm (${(motorization.trackLength / 100).toFixed(2)} meters)`);
    lines.push(`Number of Motors: ${motorization.motorCount}`);
    lines.push(`Remote Type: ${motorization.remoteType === 'single' ? 'Single Channel' : 'Multi Channel'}`);
    lines.push('');
  }

  lines.push('='.repeat(60));
  lines.push(`Generated: ${new Date().toLocaleString()}`);
  lines.push('='.repeat(60));

  return lines.join('\n');
}
