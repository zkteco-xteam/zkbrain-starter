import React, { useState } from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useZKBrain } from './src/hooks/useZKBrain';
import { I18nProvider, useI18n } from './src/utils/i18n';
import { DeviceTab } from './src/screens/DeviceTab';
import { WaveformTab } from './src/screens/WaveformTab';
import { RecordTab } from './src/screens/RecordTab';
import { OtaStressTab } from './src/screens/OtaStressTab';
import { DiagnosticsTab } from './src/screens/DiagnosticsTab';

type TabKey = 'device' | 'wave' | 'record' | 'ota' | 'diag';

function AppContent() {
  const [tab, setTab] = useState<TabKey>('device');
  const brain = useZKBrain();
  const { isZh, toggleLang, t } = useI18n();
  const targetAddr = brain.connectedDevice?.address ?? brain.devices[0]?.address ?? '';

  const tabItems: Array<{ key: TabKey; label: string }> = [
    { key: 'device', label: t('设备', 'DEVICE') },
    { key: 'wave', label: t('波形', 'WAVE') },
    { key: 'record', label: t('录制', 'RECORD') },
    { key: 'ota', label: t('OTA/压测', 'OTA') },
    { key: 'diag', label: t('诊断', 'DIAG') },
  ];

  return (
    <SafeAreaView style={s.root}>
      <View style={s.topBar}>
        <View>
          <Text style={s.brand}>{t('ZKBrain React Native 1:1 监测', 'ZKBrain React Native 1:1')}</Text>
          <Text style={s.status}>{brain.connState} • {brain.sampleRate} Hz</Text>
        </View>
        <TouchableOpacity style={s.langBtn} onPress={toggleLang}>
          <Text style={s.langTxt}>{isZh ? 'EN' : '中文'}</Text>
        </TouchableOpacity>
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
            enabledChartMetrics={brain.enabledChartMetrics}
            onToggleChartMetric={brain.toggleChartMetric}
            onScan={brain.startScan}
            onStopScan={brain.stopScan}
            onConnect={brain.connect}
            onDisconnect={brain.disconnect}
            onSendCmd={brain.writeAscii}
          />
        )}
        {tab === 'wave' && (
          <WaveformTab
            rawSamples={brain.rawSamples}
            brain={brain.brainData}
            mems={brain.mems}
            enabledChartMetrics={brain.enabledChartMetrics}
            metricHistory={brain.metricHistory}
          />
        )}
        {tab === 'record' && (
          <RecordTab
            isLocalRec={brain.isLocalRec}
            isCloudRec={brain.isCloudRec}
            pendingCount={brain.pendingCount}
            isConnected={brain.connState === 'READY' || brain.connState === 'CONNECTED'}
            deviceName={brain.connectedDevice?.name}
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
        {tabItems.map((item) => (
          <TouchableOpacity key={item.key} style={[s.navBtn, tab === item.key && s.navActive]} onPress={() => setTab(item.key)}>
            <Text style={s.navTxt}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <AppContent />
    </I18nProvider>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0f172a' },
  topBar: { paddingHorizontal: 14, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#1e293b', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  brand: { color: '#f8fafc', fontSize: 16, fontWeight: '700' },
  status: { color: '#38bdf8', fontSize: 12, marginTop: 2 },
  langBtn: { backgroundColor: '#1e293b', borderWidth: 1, borderColor: '#38bdf8', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 6 },
  langTxt: { color: '#38bdf8', fontSize: 12, fontWeight: '700' },
  body: { flex: 1 },
  nav: { flexDirection: 'row', backgroundColor: '#1e293b', paddingVertical: 6 },
  navBtn: { flex: 1, alignItems: 'center', paddingVertical: 8 },
  navActive: { borderTopWidth: 2, borderTopColor: '#38bdf8' },
  navTxt: { color: '#cbd5e1', fontSize: 11, fontWeight: '700' },
});
