import { observer } from "mobx-react-lite";
import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { container } from "../../core/container";
import { TYPES } from "../../core/types";
import { Raza } from "../../domain/Entities/Raza";
import { CaballoConColorDTO } from "../Models/DTO/CaballoConColorDTO";
import { CaballosVM } from "../ViewModel/CaballosVM";

interface RazaDropdownProps {
  razas: Raza[];
  idRazaSeleccionada: number | null;
  onSeleccionar: (idRaza: number | null) => void;
}

const RazaDropdown: React.FC<RazaDropdownProps> = ({
  razas,
  idRazaSeleccionada,
  onSeleccionar,
}) => {
  const [visible, setVisible] = useState(false);

  const razaActual = razas.find((r) => r.id === idRazaSeleccionada);

  const handleSelect = (idRaza: number | null) => {
    onSeleccionar(idRaza);
    setVisible(false);
  };

  return (
    <>
      <Pressable
        style={[
          styles.dropdownTrigger,
          razaActual ? styles.dropdownTriggerSelected : null,
        ]}
        onPress={() => setVisible(true)}
        accessibilityRole="button"
        accessibilityLabel="Seleccionar raza"
      >
        <Text
          style={[
            styles.dropdownText,
            !razaActual ? styles.dropdownPlaceholder : null,
          ]}
          numberOfLines={1}
        >
          {razaActual ? razaActual.nombre : "Seleccionar raza..."}
        </Text>
        <Text style={styles.dropdownChevron}>▾</Text>
      </Pressable>

      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setVisible(false)}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Seleccione una raza</Text>

            <Pressable
              style={[
                styles.modalOption,
                idRazaSeleccionada === null ? styles.modalOptionActive : null,
              ]}
              onPress={() => handleSelect(null)}
            >
              <Text style={styles.modalOptionClearText}>— Sin seleccionar —</Text>
            </Pressable>

            <FlatList
              data={razas}
              keyExtractor={(item) => String(item.id)}
              renderItem={({ item }) => {
                const isSelected = item.id === idRazaSeleccionada;
                return (
                  <Pressable
                    style={[
                      styles.modalOption,
                      isSelected ? styles.modalOptionActive : null,
                    ]}
                    onPress={() => handleSelect(item.id)}
                  >
                    <Text
                      style={[
                        styles.modalOptionText,
                        isSelected ? styles.modalOptionTextActive : null,
                      ]}
                    >
                      {item.nombre}
                    </Text>
                  </Pressable>
                );
              }}
            />

            <Pressable
              style={styles.modalCancelButton}
              onPress={() => setVisible(false)}
            >
              <Text style={styles.modalCancelText}>Cancelar</Text>
            </Pressable>
          </View>
        </Pressable>
      </Modal>
    </>
  );
};

interface CaballoRowProps {
  caballo: CaballoConColorDTO;
  razas: Raza[];
  onSeleccionarRaza: (idCaballo: number, idRaza: number | null) => void;
}

const CaballoRow: React.FC<CaballoRowProps> = observer(
  ({ caballo, razas, onSeleccionarRaza }) => {
    return (
      <View style={[styles.rowCard, { backgroundColor: caballo.color }]}>
        <View style={styles.animalInfo}>
          <Text style={styles.animalName}>{caballo.nombre}</Text>
          <Text style={styles.animalGender}>{caballo.genero}</Text>
        </View>

        <View style={styles.pickerContainer}>
          <RazaDropdown
            razas={razas}
            idRazaSeleccionada={caballo.idRazaSeleccionada}
            onSeleccionar={(idRaza) => onSeleccionarRaza(caballo.id, idRaza)}
          />
        </View>
      </View>
    );
  }
);

const CaballosViewContent: React.FC<{ vm: CaballosVM }> = observer(({ vm }) => {
  useEffect(() => {
    void vm.cargarDatos();
  }, [vm]);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <View style={styles.header}>
        <Text style={styles.title}>Cortijo Andaluz</Text>
        <Text style={styles.subtitle}>Clasificación de llegadas de hoy</Text>
        <View style={styles.dateBadge}>
          <Text style={styles.dateText}>{vm.fechaActualFormateada}</Text>
        </View>
      </View>

      <View style={styles.legendRow}>
        <View style={styles.legendItem}>
          <View style={[styles.legendSwatch, styles.swatchCaballo]} />
          <Text style={styles.legendLabel}>Caballo</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendSwatch, styles.swatchYegua]} />
          <Text style={styles.legendLabel}>Yegua</Text>
        </View>
        <Text style={styles.pendingCount}>
          Pendientes: {vm.listadoCaballo.length}
        </Text>
      </View>

      {vm.mensaje.length > 0 && (
        <View
          style={[
            styles.messageBox,
            vm.numActualizaciones > 0
              ? styles.messageSuccess
              : styles.messageInfo,
          ]}
        >
          <Text
            style={[
              styles.messageText,
              vm.numActualizaciones > 0
                ? styles.messageSuccessText
                : styles.messageInfoText,
            ]}
          >
            {vm.mensaje}
          </Text>
        </View>
      )}

      {vm.isLoading ? (
        <View style={styles.centeredContainer}>
          <ActivityIndicator size="large" color="#1D4ED8" />
          <Text style={styles.loadingText}>Cargando...</Text>
        </View>
      ) : (
        <FlatList
          data={vm.listadoCaballo.slice()}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <CaballoRow
              caballo={item}
              razas={vm.listadoRaza}
              onSeleccionarRaza={(idCaballo, idRaza) =>
                vm.seleccionarRaza(idCaballo, idRaza)
              }
            />
          )}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyTitle}>Sin pendientes</Text>
              <Text style={styles.emptySubtitle}>
                Todos los caballos y yeguas que llegaron hoy ya tienen una raza
                asignada.
              </Text>
            </View>
          }
        />
      )}

      <View style={styles.footer}>
        <Pressable
          style={[
            styles.saveButton,
            vm.isLoading || vm.listadoCaballo.length === 0
              ? styles.saveButtonDisabled
              : null,
          ]}
          disabled={vm.isLoading || vm.listadoCaballo.length === 0}
          onPress={() => void vm.guardar()}
          accessibilityRole="button"
        >
          <Text style={styles.saveButtonText}>
            Guardar
            {vm.cantidadSeleccionados > 0
              ? ` (${vm.cantidadSeleccionados})`
              : ""}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
});

export const CaballosView: React.FC = () => {
  const vm = useMemo(() => container.get<CaballosVM>(TYPES.CaballosVM), []);
  return <CaballosViewContent vm={vm} />;
};

export default CaballosView;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },
  header: {
    backgroundColor: "#1E3A5F",
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  subtitle: {
    fontSize: 14,
    color: "#CBD5E1",
    marginTop: 2,
  },
  dateBadge: {
    marginTop: 10,
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.16)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  dateText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
    textTransform: "capitalize",
  },
  legendRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: "#E5E7EB",
    gap: 16,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  legendSwatch: {
    width: 16,
    height: 16,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#9CA3AF",
  },
  swatchCaballo: {
    backgroundColor: "#FFFFFF",
  },
  swatchYegua: {
    backgroundColor: "#D6EAFF",
  },
  legendLabel: {
    fontSize: 13,
    color: "#374151",
    fontWeight: "500",
  },
  pendingCount: {
    marginLeft: "auto",
    fontSize: 13,
    fontWeight: "700",
    color: "#1F2937",
  },
  messageBox: {
    marginHorizontal: 16,
    marginTop: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
  },
  messageSuccess: {
    backgroundColor: "#DCFCE7",
    borderColor: "#86EFAC",
  },
  messageInfo: {
    backgroundColor: "#FEF3C7",
    borderColor: "#FCD34D",
  },
  messageText: {
    fontSize: 14,
    fontWeight: "600",
  },
  messageSuccessText: {
    color: "#166534",
  },
  messageInfoText: {
    color: "#92400E",
  },
  listContent: {
    padding: 16,
    gap: 10,
    flexGrow: 1,
  },
  rowCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    gap: 12,
  },
  animalInfo: {
    flex: 1,
  },
  animalName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },
  animalGender: {
    fontSize: 12,
    color: "#4B5563",
    marginTop: 2,
  },
  pickerContainer: {
    flex: 1.3,
  },
  dropdownTrigger: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#94A3B8",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  dropdownTriggerSelected: {
    borderColor: "#2563EB",
    backgroundColor: "#F8FAFC",
  },
  dropdownText: {
    fontSize: 14,
    color: "#111827",
    flex: 1,
  },
  dropdownPlaceholder: {
    color: "#6B7280",
  },
  dropdownChevron: {
    fontSize: 14,
    color: "#4B5563",
    marginLeft: 6,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    padding: 24,
  },
  modalContent: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    maxHeight: "70%",
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 12,
  },
  modalOption: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 4,
  },
  modalOptionActive: {
    backgroundColor: "#DBEAFE",
  },
  modalOptionText: {
    fontSize: 15,
    color: "#1F2937",
  },
  modalOptionTextActive: {
    color: "#1D4ED8",
    fontWeight: "700",
  },
  modalOptionClearText: {
    fontSize: 14,
    color: "#6B7280",
    fontStyle: "italic",
  },
  modalCancelButton: {
    marginTop: 10,
    paddingVertical: 10,
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
  },
  modalCancelText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#DC2626",
  },
  centeredContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  loadingText: {
    fontSize: 14,
    color: "#4B5563",
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 32,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 6,
  },
  emptySubtitle: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
  },
  footer: {
    padding: 16,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
  },
  saveButton: {
    backgroundColor: "#1D4ED8",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  saveButtonDisabled: {
    backgroundColor: "#93C5FD",
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});
