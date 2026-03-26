'use client';

import { useState } from 'react';
import { calculateFabric, calculateMotorization, formatMeasurement, MeasurementData } from '@/lib/calculations';

export default function Home() {
  const [formData, setFormData] = useState<MeasurementData>({
    projectName: '',
    clientName: '',
    roomName: '',
    roomReference: '',
    windowWidth: 0,
    windowDrop: 0,
    openingType: '1-way',
    curtainType: 'curtains',
    mounting: 'ceiling',
    style: 'wave',
    fullness: 2.5,
    fabricWidth: 140,
    isDoubleWidth: false,
    isMotorized: false,
  });

  const [result, setResult] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : type === 'number' ? parseFloat(value) || 0 : value,
    }));
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.projectName || !formData.clientName || !formData.roomName || formData.windowWidth <= 0 || formData.windowDrop <= 0) {
      alert('Please fill in all required fields');
      return;
    }

    const fabric = calculateFabric({
      windowWidth: formData.windowWidth,
      windowDrop: formData.windowDrop,
      fullness: formData.fullness,
      fabricWidth: formData.fabricWidth,
      isDoubleWidth: formData.isDoubleWidth,
      curtainType: formData.curtainType,
    });

    const motorization = calculateMotorization({
      windowWidth: formData.windowWidth,
      openingType: formData.openingType,
      curtainType: formData.curtainType,
    });

    const stitchingSheet = formatMeasurement(formData, fabric, motorization);
    setResult(stitchingSheet);
    setShowResult(true);
  };

  const handleDownloadPDF = () => {
    if (!result) return;

    const element = document.createElement('div');
    element.style.padding = '20px';
    element.style.fontFamily = 'monospace';
    element.style.whiteSpace = 'pre-wrap';
    element.style.wordWrap = 'break-word';
    element.textContent = result;

    const printWindow = window.open('', '', 'height=600,width=800');
    if (printWindow) {
      printWindow.document.write('<pre style="font-family: monospace; padding: 20px;">' + result.replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</pre>');
      printWindow.document.close();
      printWindow.print();
    }
  };

  const handleDownloadText = () => {
    if (!result) return;

    const element = document.createElement('a');
    const file = new Blob([result], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `stitching-sheet-${formData.projectName}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleReset = () => {
    setFormData({
      projectName: '',
      clientName: '',
      roomName: '',
      roomReference: '',
      windowWidth: 0,
      windowDrop: 0,
      openingType: '1-way',
      curtainType: 'curtains',
      mounting: 'ceiling',
      style: 'wave',
      fullness: 2.5,
      fabricWidth: 140,
      isDoubleWidth: false,
      isMotorized: false,
    });
    setShowResult(false);
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-6xl mx-auto p-4">
        {/* Header */}
        <div className="text-center py-8">
          <h1 className="text-5xl font-bold text-gray-800 mb-2">Curtain Calc</h1>
          <p className="text-lg text-gray-600">Professional Measurement & Calculation Tool</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Measurement Form</h2>

            <form onSubmit={handleCalculate} className="space-y-6">
              {/* Project Information */}
              <div className="border-b pb-6">
                <h3 className="text-lg font-semibold text-gray-700 mb-4">Project Information</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Client Name *</label>
                    <input
                      type="text"
                      name="clientName"
                      value={formData.clientName}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="Enter client name"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Project Name *</label>
                    <input
                      type="text"
                      name="projectName"
                      value={formData.projectName}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="Enter project name"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Room Information */}
              <div className="border-b pb-6">
                <h3 className="text-lg font-semibold text-gray-700 mb-4">Room Information</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Room Name *</label>
                    <input
                      type="text"
                      name="roomName"
                      value={formData.roomName}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="e.g., Living Room, Bedroom"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Reference</label>
                    <input
                      type="text"
                      name="roomReference"
                      value={formData.roomReference}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="e.g., Window 1, Main Window"
                    />
                  </div>
                </div>
              </div>

              {/* Window Measurements */}
              <div className="border-b pb-6">
                <h3 className="text-lg font-semibold text-gray-700 mb-4">Window Measurements</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Width (cm) *</label>
                    <input
                      type="number"
                      name="windowWidth"
                      value={formData.windowWidth || ''}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="0"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Drop/Height (cm) *</label>
                    <input
                      type="number"
                      name="windowDrop"
                      value={formData.windowDrop || ''}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="0"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Window Options */}
              <div className="border-b pb-6">
                <h3 className="text-lg font-semibold text-gray-700 mb-4">Window Options</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Opening Type</label>
                    <select
                      name="openingType"
                      value={formData.openingType}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="1-way">One Way</option>
                      <option value="2-way">Two Way</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Curtain Type</label>
                    <select
                      name="curtainType"
                      value={formData.curtainType}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="curtains">Curtains</option>
                      <option value="sheer">Sheer</option>
                      <option value="both">Both</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Mounting</label>
                    <select
                      name="mounting"
                      value={formData.mounting}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="ceiling">From Ceiling</option>
                      <option value="wall">From Wall</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Style</label>
                    <select
                      name="style"
                      value={formData.style}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="American">American</option>
                      <option value="wave">Wave</option>
                      <option value="pencil">Pencil</option>
                      <option value="eyelet">Eyelet</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Fabric Specifications */}
              <div className="border-b pb-6">
                <h3 className="text-lg font-semibold text-gray-700 mb-4">Fabric Specifications</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Fullness Multiplier</label>
                    <select
                      name="fullness"
                      value={formData.fullness}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value={2}>2x</option>
                      <option value={2.5}>2.5x</option>
                      <option value={3}>3x</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Fabric Width (cm)</label>
                    <select
                      name="fabricWidth"
                      value={formData.fabricWidth}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value={140}>140 cm</option>
                      <option value={280}>280 cm (Double)</option>
                      <option value={150}>150 cm</option>
                      <option value={300}>300 cm (Double)</option>
                    </select>
                  </div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      name="isDoubleWidth"
                      checked={formData.isDoubleWidth}
                      onChange={handleChange}
                      className="w-4 h-4 text-primary rounded focus:ring-2 focus:ring-primary"
                    />
                    <label className="ml-2 text-sm font-medium text-gray-700">Double Width Fabric</label>
                  </div>
                </div>
              </div>

              {/* Motorization */}
              <div className="pb-6">
                <div className="flex items-center mb-4">
                  <input
                    type="checkbox"
                    name="isMotorized"
                    checked={formData.isMotorized}
                    onChange={handleChange}
                    className="w-4 h-4 text-primary rounded focus:ring-2 focus:ring-primary"
                  />
                  <label className="ml-2 text-lg font-semibold text-gray-700">Motorized Curtains</label>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-4">
                <button
                  type="submit"
                  className="flex-1 bg-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition"
                >
                  Calculate
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="flex-1 bg-gray-300 text-gray-800 font-bold py-3 px-6 rounded-lg hover:bg-gray-400 transition"
                >
                  Reset
                </button>
              </div>
            </form>
          </div>

          {/* Result Section */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Stitching Sheet</h2>

            {showResult && result ? (
              <div>
                <div className="bg-gray-50 p-6 rounded-lg mb-6 border border-gray-200 max-h-96 overflow-y-auto">
                  <pre className="text-xs font-mono text-gray-800 whitespace-pre-wrap break-words">{result}</pre>
                </div>

                <div className="flex flex-col gap-3">
                  <button
                    onClick={handleDownloadText}
                    className="w-full bg-secondary text-white font-bold py-3 px-6 rounded-lg hover:bg-yellow-600 transition"
                  >
                    Download as Text
                  </button>
                  <button
                    onClick={handleDownloadPDF}
                    className="w-full bg-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition"
                  >
                    Print / Save as PDF
                  </button>
                  <button
                    onClick={() => {
                      const textarea = document.createElement('textarea');
                      textarea.value = result;
                      document.body.appendChild(textarea);
                      textarea.select();
                      document.execCommand('copy');
                      document.body.removeChild(textarea);
                      alert('Copied to clipboard!');
                    }}
                    className="w-full bg-green-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-green-600 transition"
                  >
                    Copy to Clipboard
                  </button>
                </div>
              </div>
            ) : (
              <div className="h-96 flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg">
                <p className="text-gray-500 text-center">
                  Fill in the form and click "Calculate" to generate your stitching sheet
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center py-8 text-gray-600">
          <p>© 2024 Curtain Calc - Professional Measurement Tool</p>
        </div>
      </div>
    </div>
  );
}
