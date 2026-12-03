import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { OtaProgressDto } from '@zkteco/react-native-zkbrain-sdk';

interface Props {
  targetAddr: string;
  ota: OtaProgressDto;
  stress: { running: boolean; round: number; total: number; pass: number; fail: number };
  onStartOta: (addr: string, path: string) => void;
  onAbortOta: () => void;
  onStartStress: (addr: string) => void;
  onStopStress: () => void;
}

export function OtaStressTab(p: Props) {
  const [fwPath, setFwPath] = useState('/sdcard/Download/firmware.zip');

  return (
    <ScrollView style={s.page}>
      <View style={s.card}>
        <Text style={s.title}>Firmware OTA (Nordic DFU / JL OTA)</Text>
        <TextInput style={s.input} value={fwPath} onChangeText={setFwPath} placeholderTextColor="#64748b" />
        <Text style={s.sub}>State: {p.ota.state} ({p.ota.percent}%) {p.ota.message}</Text>
        <View style={s.row}>
          <TouchableOpacity style={s.btn} onPress={() => p.targetAddr && p.onStartOta(p.targetAddr, fwPath)}>
            <Text style={s.btnTxt}>Start OTA</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.btnWarn} onPress={p.onAbortOta}>
            <Text style={s.btnTxt}>Abort</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={s.card}>
        <Text style={s.title}>N-Round Scan-Connect-Disconnect Stress</Text>
        <Text style={s.sub}>Round {p.stress.round}/{p.stress.total} | PASS={p.stress.pass} FAIL={p.stress.fail}</Text>
        <TouchableOpacity
          style={[s.btn, p.stress.running && s.btnWarn, { marginTop: 10 }]}
          onPress={() => (p.stress.running ? p.onStopStress() : p.onStartStress(p.targetAddr))}
        >
          <Text style={s.btnTxt}>{p.stress.running ? 'Stop Stress' : 'Run 5-Round Stress Test'}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, padding: 12 },
  card: { backgroundColor: '#1e293b', borderRadius: 12, padding: 14, marginBottom: 12 },
  title: { color: '#f8fafc', fontSize: 15, fontWeight: '700', marginBottom: 6 },
  sub: { color: '#94a3b8', fontSize: 12 },
  input: { backgroundColor: '#0f172a', color: '#e2e8f0', padding: 8, borderRadius: 8, marginBottom: 8 },
  row: { flexDirection: 'row', gap: 8, marginTop: 10 },
  btn: { backgroundColor: '#0284c7', paddingVertical: 9, paddingHorizontal: 14, borderRadius: 8 },
  btnWarn: { backgroundColor: '#dc2626', paddingVertical: 9, paddingHorizontal: 14, borderRadius: 8 },
  btnTxt: { color: '#fff', fontWeight: '600', fontSize: 12 },
});
