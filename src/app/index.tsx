import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  Alert,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

const GREEN = "#123C30";
const GOLD = "#F1D58A";
const CREAM = "#F7F5EF";
const MUTED = "#718078";

const categories = [
  { icon: "📖", title: "القرآن الكريم", count: "معلومات قرآنية" },
  { icon: "🌙", title: "الأنبياء والرسل", count: "قصص وعبر" },
  { icon: "🕌", title: "السيرة النبوية", count: "حياة الرسول ﷺ" },
  { icon: "🤲", title: "الأذكار والأدعية", count: "ذكر وطمأنينة" },
  { icon: "⭐", title: "الصحابة", count: "شخصيات ومواقف" },
  { icon: "💚", title: "الأخلاق الإسلامية", count: "قيم وآداب" },
];

export default function Index() {
  const [saved, setSaved] = useState(false);
  const [storageReady, setStorageReady] = useState(false);
  const [activeTab, setActiveTab] = useState("الرئيسية");
  const [showDetail, setShowDetail] = useState(false);

  useEffect(() => {
    let mounted = true;

    const loadSaved = async () => {
      try {
        const value = await AsyncStorage.getItem("@zad/saved-daily-info");

        if (mounted) {
          setSaved(value === "true");
        }
      } catch (error) {
        console.warn("Failed to load saved information:", error);
      } finally {
        if (mounted) {
          setStorageReady(true);
        }
      }
    };

    loadSaved();

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!storageReady) return;

    AsyncStorage.setItem("@zad/saved-daily-info", String(saved)).catch(
      (error) => {
        console.warn("Failed to save information:", error);
      },
    );
  }, [saved, storageReady]);

  if (showDetail) {
    return (
      <SafeAreaView style={styles.safe}>
        <StatusBar backgroundColor={CREAM} barStyle="dark-content" />

        <ScrollView
          contentContainerStyle={{
            padding: 22,
            paddingBottom: 40,
          }}
          showsVerticalScrollIndicator={false}
        >
          <Pressable
            onPress={() => setShowDetail(false)}
            style={{
              alignSelf: "flex-end",
              padding: 12,
              backgroundColor: "#E9EEE5",
              borderRadius: 13,
              marginBottom: 25,
            }}
          >
            <Text style={{ color: GREEN, fontWeight: "bold" }}>
              ← العودة للرئيسية
            </Text>
          </Pressable>

          <Text
            style={{
              color: MUTED,
              textAlign: "right",
              fontSize: 13,
            }}
          >
            زاد / المعلومة الإسلامية
          </Text>

          <Text
            style={{
              color: GREEN,
              fontSize: 27,
              fontWeight: "bold",
              textAlign: "right",
              marginTop: 15,
              marginBottom: 20,
            }}
          >
            أركان الإسلام الخمسة
          </Text>

          <View
            style={{
              backgroundColor: GREEN,
              padding: 23,
              borderRadius: 22,
              marginBottom: 25,
            }}
          >
            <Text
              style={{
                color: GOLD,
                fontSize: 15,
                fontWeight: "bold",
                textAlign: "right",
                marginBottom: 15,
              }}
            >
              الحديث الشريف
            </Text>

            <Text
              style={{
                color: "#FFFFFF",
                fontSize: 19,
                fontWeight: "bold",
                textAlign: "right",
                lineHeight: 34,
              }}
            >
              «بُنِيَ الإسلامُ على خمسٍ: شهادة أن لا إله إلا الله وأن محمداً
              رسول الله، وإقام الصلاة، وإيتاء الزكاة، والحج، وصوم رمضان».
            </Text>
          </View>

          <Text
            style={{
              color: GREEN,
              fontSize: 21,
              fontWeight: "bold",
              textAlign: "right",
              marginBottom: 12,
            }}
          >
            الشرح المبسط
          </Text>

          <Text
            style={{
              color: "#40554A",
              fontSize: 16,
              textAlign: "right",
              lineHeight: 30,
              marginBottom: 25,
            }}
          >
            يبين الحديث أن الإسلام يقوم على خمسة أركان عظيمة، وهي:
            {"\n\n"}
            1. الشهادتان.
            {"\n"}
            2. إقامة الصلاة.
            {"\n"}
            3. إيتاء الزكاة.
            {"\n"}
            4. صوم رمضان.
            {"\n"}
            5. حج بيت الله الحرام لمن استطاع إليه سبيلاً.
          </Text>

          <View
            style={{
              backgroundColor: "#E9EEE5",
              borderRadius: 18,
              padding: 18,
              marginBottom: 22,
            }}
          >
            <Text
              style={{
                color: GREEN,
                fontSize: 18,
                fontWeight: "bold",
                textAlign: "right",
                marginBottom: 12,
              }}
            >
              📚 المصادر والمراجع
            </Text>

            <Text
              style={{
                color: "#40554A",
                fontSize: 14,
                textAlign: "right",
                lineHeight: 27,
              }}
            >
              • صحيح البخاري، كتاب الإيمان، حديث رقم 8.
              {"\n"}• صحيح مسلم، كتاب الإيمان، حديث رقم 16.
              {"\n\n"}
              درجة الحديث: صحيح، متفق عليه.
            </Text>
          </View>

          <Text
            style={{
              color: MUTED,
              fontSize: 12,
              textAlign: "center",
            }}
          >
            زاد — تعلّم دينك خطوة بخطوة
          </Text>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar backgroundColor={CREAM} barStyle="dark-content" />

      <View style={styles.container}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          {activeTab === "المحفوظات" ? (
            <View style={{ paddingTop: 25 }}>
              <Text
                style={{
                  color: GREEN,
                  fontSize: 27,
                  fontWeight: "bold",
                  textAlign: "right",
                  marginBottom: 10,
                }}
              >
                محفوظاتي ♥
              </Text>

              <Text
                style={{
                  color: MUTED,
                  textAlign: "right",
                  marginBottom: 25,
                }}
              >
                المعلومات الإسلامية التي اخترت الاحتفاظ بها
              </Text>

              {saved ? (
                <View
                  style={{
                    backgroundColor: "#FFFFFF",
                    borderRadius: 20,
                    padding: 20,
                    borderWidth: 1,
                    borderColor: "#ECEBE4",
                  }}
                >
                  <Text
                    style={{
                      color: GREEN,
                      fontSize: 19,
                      fontWeight: "bold",
                      textAlign: "right",
                    }}
                  >
                    أركان الإسلام الخمسة
                  </Text>

                  <Text
                    style={{
                      color: MUTED,
                      textAlign: "right",
                      marginTop: 10,
                      lineHeight: 25,
                    }}
                  >
                    الحديث الشريف الذي يبين أركان الإسلام الخمسة.
                  </Text>

                  <View
                    style={{
                      flexDirection: "row-reverse",
                      justifyContent: "space-between",
                      marginTop: 20,
                    }}
                  >
                    <Pressable
                      onPress={() => setShowDetail(true)}
                      style={{
                        backgroundColor: GOLD,
                        padding: 12,
                        borderRadius: 12,
                      }}
                    >
                      <Text style={{ color: GREEN, fontWeight: "bold" }}>
                        اقرأ المعلومة ←
                      </Text>
                    </Pressable>

                    <Pressable
                      onPress={() =>
                        Alert.alert(
                          "حذف المعلومة",
                          "هل تريد إزالة هذه المعلومة من المحفوظات؟",
                          [
                            { text: "إلغاء", style: "cancel" },
                            {
                              text: "حذف",
                              style: "destructive",
                              onPress: () => setSaved(false),
                            },
                          ],
                        )
                      }
                      style={{
                        backgroundColor: "#F8E8E5",
                        padding: 12,
                        borderRadius: 12,
                      }}
                    >
                      <Text style={{ color: "#B33A32", fontWeight: "bold" }}>
                        إزالة ♥
                      </Text>
                    </Pressable>
                  </View>
                </View>
              ) : (
                <View
                  style={{
                    backgroundColor: "#E9EEE5",
                    padding: 30,
                    borderRadius: 20,
                    alignItems: "center",
                    marginTop: 20,
                  }}
                >
                  <Text style={{ fontSize: 40 }}>♡</Text>
                  <Text
                    style={{
                      color: GREEN,
                      fontSize: 18,
                      fontWeight: "bold",
                      marginTop: 12,
                    }}
                  >
                    لا توجد معلومات محفوظة
                  </Text>
                  <Text style={{ color: MUTED, marginTop: 8 }}>
                    احفظ المعلومات التي تعجبك لتعود إليها لاحقاً.
                  </Text>
                </View>
              )}
            </View>
          ) : (
            <>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.brand}>
              <View style={styles.logo}>
                <Text style={styles.logoText}>ز</Text>
              </View>
              <View>
                <Text style={styles.brandName}>زاد</Text>
                <Text style={styles.brandSubtitle}>معرفة تزيدك كل يوم</Text>
              </View>
            </View>

            <Pressable
              style={styles.notification}
              onPress={() =>
                Alert.alert("زاد", "لا توجد إشعارات جديدة حالياً.")
              }
            >
              <Text style={styles.notificationIcon}>♧</Text>
            </Pressable>
          </View>

          {/* Greeting */}
          <View style={styles.greeting}>
            <Text style={styles.greetingText}>السلام عليكم ورحمة الله 👋</Text>
            <Text style={styles.greetingTitle}>
              رحلة معرفة جديدة تبدأ اليوم
            </Text>
            <Text style={styles.greetingSubtitle}>
              تعلّم شيئاً جديداً عن دينك كل يوم.
            </Text>
          </View>

          {/* Daily Knowledge */}
          <View style={styles.dailyCard}>
            <View style={styles.cardTop}>
              <View style={styles.dailyBadge}>
                <Text style={styles.dailyBadgeText}>✦ معلومة اليوم</Text>
              </View>
              <Text style={styles.cardDecoration}>ز</Text>
            </View>

            <Text style={styles.question}>هل تعلم؟</Text>

            <Text style={styles.dailyTitle}>
              المعرفة تبدأ بسؤال، وتكبر بالتعلّم.
            </Text>

            <Text style={styles.dailyDescription}>
              اكتشف معلومة إسلامية جديدة، تعرّف على شرحها، واطّلع على مصدرها
              الموثوق.
            </Text>

            <View style={styles.cardActions}>
              <Pressable
                style={styles.discoverButton}
                onPress={() => setShowDetail(true)}
              >
                <Text style={styles.discoverText}>اكتشف المعلومة ←</Text>
              </Pressable>

              <Pressable
                style={styles.saveButton}
                onPress={() => setSaved((previous) => !previous)}
              >
                <Text style={styles.saveText}>{saved ? "♥" : "♡"}</Text>
              </Pressable>
            </View>
          </View>

          {/* Categories */}
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>اكتشف المعرفة</Text>
              <Text style={styles.sectionSubtitle}>
                تعرّف على مختلف جوانب دينك
              </Text>
            </View>
            <Text style={styles.sectionSymbol}>✧</Text>
          </View>

          <View style={styles.categories}>
            {categories.map((item) => (
              <Pressable
                key={item.title}
                style={styles.category}
                onPress={() =>
                  Alert.alert(item.title, "سيتم تطوير هذا القسم قريباً.")
                }
              >
                <Text style={styles.categoryIcon}>{item.icon}</Text>
                <Text style={styles.categoryTitle}>{item.title}</Text>
                <Text style={styles.categoryCount}>{item.count}</Text>
              </Pressable>
            ))}
          </View>

          {/* Learning message */}
          <View style={styles.motivation}>
            <Text style={styles.motivationIcon}>🌱</Text>
            <View style={styles.motivationContent}>
              <Text style={styles.motivationTitle}>خطوة صغيرة كل يوم</Text>
              <Text style={styles.motivationText}>
                اجعل طلب العلم عادة جميلة في حياتك.
              </Text>
            </View>
          </View>
            </>
          )}
        </ScrollView>

        {/* Bottom Navigation */}
        <View style={styles.bottomNav}>
          {[
            { icon: "⌂", label: "الرئيسية" },
            { icon: "▦", label: "التصنيفات" },
            { icon: "♡", label: "المحفوظات" },
            { icon: "◉", label: "حسابي" },
          ].map((tab) => (
            <Pressable
              key={tab.label}
              style={styles.navItem}
              onPress={() => setActiveTab(tab.label)}
            >
              <Text
                style={[
                  styles.navIcon,
                  activeTab === tab.label && styles.navActive,
                ]}
              >
                {tab.icon}
              </Text>
              <Text
                style={[
                  styles.navLabel,
                  activeTab === tab.label && styles.navActive,
                ]}
              >
                {tab.label}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: CREAM,
  },
  container: {
    flex: 1,
    backgroundColor: CREAM,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 25,
  },
  header: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },
  brand: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 10,
  },
  logo: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: GREEN,
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    color: GOLD,
    fontSize: 29,
    fontWeight: "bold",
  },
  brandName: {
    color: GREEN,
    fontSize: 25,
    fontWeight: "bold",
    textAlign: "right",
  },
  brandSubtitle: {
    color: MUTED,
    fontSize: 11,
    textAlign: "right",
  },
  notification: {
    width: 43,
    height: 43,
    borderRadius: 15,
    backgroundColor: "#EAEDE6",
    alignItems: "center",
    justifyContent: "center",
  },
  notificationIcon: {
    color: GREEN,
    fontSize: 24,
  },
  greeting: {
    alignItems: "flex-end",
    marginBottom: 23,
  },
  greetingText: {
    color: GREEN,
    fontSize: 16,
    fontWeight: "600",
    textAlign: "right",
  },
  greetingTitle: {
    color: "#263C32",
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 10,
    textAlign: "right",
  },
  greetingSubtitle: {
    color: MUTED,
    fontSize: 13,
    marginTop: 7,
    textAlign: "right",
  },
  dailyCard: {
    backgroundColor: GREEN,
    borderRadius: 23,
    padding: 21,
    marginBottom: 30,
  },
  cardTop: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dailyBadge: {
    backgroundColor: "#315849",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
  },
  dailyBadgeText: {
    color: GOLD,
    fontSize: 12,
    fontWeight: "600",
  },
  cardDecoration: {
    color: "#426657",
    fontSize: 45,
    fontWeight: "bold",
  },
  question: {
    color: GOLD,
    fontSize: 21,
    fontWeight: "bold",
    textAlign: "right",
    marginTop: 12,
  },
  dailyTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "right",
    lineHeight: 30,
    marginTop: 10,
  },
  dailyDescription: {
    color: "#D4E2D9",
    fontSize: 13,
    textAlign: "right",
    lineHeight: 23,
    marginTop: 10,
  },
  cardActions: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 20,
  },
  discoverButton: {
    backgroundColor: GOLD,
    paddingVertical: 12,
    paddingHorizontal: 17,
    borderRadius: 13,
  },
  discoverText: {
    color: GREEN,
    fontSize: 13,
    fontWeight: "bold",
  },
  saveButton: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: "#315849",
    alignItems: "center",
    justifyContent: "center",
  },
  saveText: {
    color: GOLD,
    fontSize: 25,
  },
  sectionHeader: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    color: GREEN,
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "right",
  },
  sectionSubtitle: {
    color: MUTED,
    fontSize: 12,
    textAlign: "right",
    marginTop: 5,
  },
  sectionSymbol: {
    color: "#C5A65D",
    fontSize: 30,
  },
  categories: {
    flexDirection: "row-reverse",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },
  category: {
    width: "48%",
    minHeight: 125,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 14,
    alignItems: "flex-end",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#ECEBE4",
  },
  categoryIcon: {
    fontSize: 25,
    marginBottom: 10,
  },
  categoryTitle: {
    color: GREEN,
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "right",
  },
  categoryCount: {
    color: MUTED,
    fontSize: 11,
    marginTop: 6,
    textAlign: "right",
  },
  motivation: {
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: "#E9EEE5",
    borderRadius: 17,
    padding: 16,
    marginTop: 25,
  },
  motivationIcon: {
    fontSize: 28,
    marginLeft: 12,
  },
  motivationContent: {
    flex: 1,
    alignItems: "flex-end",
  },
  motivationTitle: {
    color: GREEN,
    fontWeight: "bold",
    fontSize: 14,
  },
  motivationText: {
    color: MUTED,
    fontSize: 11,
    marginTop: 5,
    textAlign: "right",
  },
  bottomNav: {
    flexDirection: "row-reverse",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#EAEAE4",
    paddingVertical: 10,
    paddingBottom: 13,
  },
  navItem: {
    alignItems: "center",
    minWidth: 65,
    gap: 3,
  },
  navIcon: {
    color: "#8A968F",
    fontSize: 25,
  },
  navLabel: {
    color: "#8A968F",
    fontSize: 11,
  },
  navActive: {
    color: GREEN,
    fontWeight: "bold",
  },
});
