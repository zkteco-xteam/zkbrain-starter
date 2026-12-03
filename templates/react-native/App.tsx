import React, { useState } from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useZKBrain } from './src/hooks/useZKBrain';
import { DeviceTab } from './src/screens/DeviceTab';
import { WaveformTab } from './src/screens/WaveformTab';
import { RecordTab } from './src/screens/RecordTab';
import { OtaStressTab } from './src/screens/OtaStressTab';
import { DiagnosticsTab } from './src/screens/DiagnosticsTab';

type TabKey = 'device' | 'wave' | 'record' | 'ota' | 'diag';

export default function App() {
  const [tab, setTab] = useState<TabKey>('device');
  const brain = useZKBrain();
  const targetAddr = brain.connectedDevice?.address ?? brain.devices[0]?.address ?? '';

  return (
    <SafeAreaView style={s.root}>
      <View style={s.topBar}>
        <Text style={s.brand}>ZKBrain React Native 1:1</Text>
        <Text style={s.status}>{brain.connState} • {brain.sampleRate} Hz</Text>
      </View>

      <View style={s.body}>
        {tab === 'device' && (
          <DeviceTab
            connState={brain.connState}
            isScanning={brain.isScanning}
            devices={brain.devices}
            connectedDevice={brain.connectedDevice}
            brain={brain.brainData}
            sampleRate={brain.sampleRate}
            onScan={brain.startScan}
            onStopScan={brain.stopScan}
            onConnect={brain.connect}
            onDisconnect={brain.disconnect}
            onSendCmd={brain.writeAscii}
          />
        )}
        {tab === 'wave' && <WaveformTab rawSamples={brain.rawSamples} brain={brain.brainData} mems={brain.mems} />}
        {tab === 'record' && (
          <RecordTab
            isLocalRec={brain.isLocalRec}
            isCloudRec={brain.isCloudRec}
            pendingCount={brain.pendingCount}
            onToggleLocal={brain.toggleLocalRec}
            onToggleCloud={brain.toggleCloudRec}
            onSyncPending={brain.syncPending}
          />
        )}
        {tab === 'ota' && (
          <OtaStressTab
            targetAddr={targetAddr}
            ota={brain.ota}
            stress={brain.stressStatus}
            onStartOta={brain.startOta}
            onAbortOta={brain.abortOta}
            onStartStress={brain.runStressCycle}
            onStopStress={brain.stopStressCycle}
          />
        )}
        {tab === 'diag' && (
          <DiagnosticsTab
            selfCheck={brain.selfCheck}
            logs={brain.logs}
            onRunSelfCheck={brain.runSelfCheck}
            onExportZip={brain.exportZip}
          />
        )}
      </View>

      <View style={s.nav}>
        {(['device', 'wave', 'record', 'ota', 'diag'] as TabKey[]).map((k) => (
          <TouchableOpacity key={k} style={[s.navBtn, tab === k && s.navActive]} onPress={() => setTab(k)}>
            <Text style={s.navTxt}>{k.toUpperCase()}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0f172a' },
  topBar: { paddingHorizontal: 14, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#1e293b', flexDirection: 'row', justifyContent: 'space-between' },
  brand: { color: '#f8fafc', fontSize: 16, fontWeight: '700' },
  status: { color: '#38bdf8', fontSize: 12 },
  body: { flex: 1 },
  nav: { flexDirection: 'row', backgroundColor: '#1e293b', paddingVertical: 6 },
  navBtn: { flex: 1, alignItems: 'center', paddingVertical: 8 },
  navActive: { borderTopWidth: 2, borderTopColor: '#38bdf8' },
  navTxt: { color: '#cbd5e1', fontSize: 11, fontWeight: '700' },
});
