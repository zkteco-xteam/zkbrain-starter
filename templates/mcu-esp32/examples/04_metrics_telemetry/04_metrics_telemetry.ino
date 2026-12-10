#include <Arduino.h>
#include "ZKBrain.h"
#include "ZKBrainMetrics.h"

ZKBrain brain;

void setup() {
  Serial.begin(115200);
  delay(500);
  brain.onBrainData([](const ZKBrainData& data) {
    int fatigue = zkbrain_metrics::computeFatigueIndex(data);
    int snr = zkbrain_metrics::computeSnrScore(data);
    const char* state = zkbrain_metrics::evaluateFlowState(data);
    Serial.printf("{\"sig\":%u,\"att\":%u,\"med\":%u,\"fat\":%d,\"snr\":%d,\"state\":\"%s\"}\n",
                  data.signal, data.attention, data.meditation, fatigue, snr, state);
  });

  brain.onStatusChanged([](ZKBrainStatus status) {
    if (status == ZKBRAIN_STATUS_CONNECTED) {
      zkbrain_metrics::setSampleRate(brain, 256);
      zkbrain_metrics::setMemsEnabled(brain, true);
    }
  });
  brain.beginBle("ZKBrain");
}

void loop() {
  brain.update();
  delay(10);
}
