import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  Alert,
  Pressable,
  SafeAreaView,
  Share,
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

type IslamicInformation = {
  id: string;
  title: string;
  category: string;
  summary: string;
  mainText: string;
  evidenceTitle: string;
  evidence: string;
  explanation: string;
  source: string;
  referenceUrl: string;
  relatedId: string;
};

const informationById: Record<string, IslamicInformation> = {
  pillars: {
    id: "pillars",
    title: "أركان الإسلام الخمسة",
    category: "العقيدة والعبادات",
    summary: "حديث جامع يبين الأسس التي يقوم عليها الإسلام.",
    mainText:
      "يقوم الإسلام على خمسة أركان عظيمة: الشهادتان، وإقامة الصلاة، وإيتاء الزكاة، وصوم رمضان، وحج بيت الله لمن استطاع إليه سبيلاً.",
    evidenceTitle: "حديث نبوي شريف",
    evidence:
      "«بُنِيَ الإِسْلَامُ عَلَى خَمْسٍ: شَهَادَةِ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَإِقَامِ الصَّلَاةِ، وَإِيتَاءِ الزَّكَاةِ، وَالْحَجِّ، وَصَوْمِ رَمَضَانَ».",
    explanation:
      "يشبّه الحديث الإسلام ببناء يقوم على خمسة أركان: الشهادتين، وإقامة الصلاة، وإيتاء الزكاة، وصوم رمضان، وحج بيت الله لمن استطاع إليه سبيلاً. وهي أصول عظيمة تجمع الإيمان والعبادة والعمل.",
    source:
      "صحيح البخاري، كتاب الإيمان، حديث 8 (ترقيم Sunnah.com؛ ضمن الكتاب: 2/1). وصحيح مسلم، كتاب الإيمان، حديث 16a (ضمن الكتاب: 1/19).",
    referenceUrl: "https://sunnah.com/bukhari:8",
    relatedId: "seeking-knowledge",
  },
  "seeking-knowledge": {
    id: "seeking-knowledge",
    title: "فضل طلب العلم",
    category: "العلم والمعرفة",
    summary: "يبين الحديث فضل السعي إلى العلم النافع.",
    mainText:
      "السعي في طلب العلم النافع عملٌ عظيم، وقد ورد في الحديث أن الله ييسر لطالبه طريقاً إلى الجنة.",
    evidenceTitle: "حديث نبوي شريف",
    evidence:
      "«وَمَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ».",
    explanation:
      "يبشر الحديث من يسعى إلى طلب العلم بأن الله ييسر له بهذا السعي طريقاً إلى الجنة. واللفظ جزء من حديث أطول جمع جملة من أبواب الخير، ومنها نفع الناس وتدارس القرآن.",
    source:
      "صحيح مسلم، كتاب الذكر والدعاء والتوبة والاستغفار، حديث 2699a (ترقيم Sunnah.com؛ ضمن الكتاب: 48/48).",
    referenceUrl: "https://sunnah.com/muslim:2699a",
    relatedId: "pillars",
  },
};

export default function Index() {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [storageReady, setStorageReady] = useState(false);
  const [activeTab, setActiveTab] = useState("الرئيسية");
  const [showDetail, setShowDetail] = useState(false);
  const [currentInfoId, setCurrentInfoId] = useState("pillars");
  const currentInfo = informationById[currentInfoId] ?? informationById.pillars;
  const relatedInfo = informationById[currentInfo.relatedId];
  const currentInfoSaved = savedIds.includes(currentInfo.id);

  useEffect(() => {
    let mounted = true;

    const loadSaved = async () => {
      try {
        const value = await AsyncStorage.getItem("@zad/saved-daily-info");

        if (!mounted) return;

        // Migrate the earlier boolean value without losing the saved daily item.
        if (value === "true") {
          setSavedIds(["pillars"]);
        } else if (!value || value === "false") {
          setSavedIds([]);
        } else {
          const parsed: unknown = JSON.parse(value);
          setSavedIds(
            Array.isArray(parsed)
              ? parsed.filter(
                  (id): id is string =>
                    typeof id === "string" && Boolean(informationById[id]),
                )
              : [],
          );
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

    AsyncStorage.setItem(
      "@zad/saved-daily-info",
      JSON.stringify(savedIds),
    ).catch(
      (error) => {
        console.warn("Failed to save information:", error);
      },
    );
  }, [savedIds, storageReady]);

  const toggleSaved = (id: string) => {
    if (!storageReady) return;
    setSavedIds((previous) =>
      previous.includes(id)
        ? previous.filter((savedId) => savedId !== id)
        : [...previous, id],
    );
  };

  const shareInformation = async (information: IslamicInformation) => {
    const message = [
      `زاد | ${information.title}`,
      `التصنيف: ${information.category}`,
      information.mainText,
      `الدليل الشرعي:\n${information.evidence}`,
      `الشرح المبسط:\n${information.explanation}`,
      `المصدر والتحقق: ${information.source}`,
      `رابط المرجع: ${information.referenceUrl}`,
    ].join("\n\n");

    try {
      await Share.share({ message }, { dialogTitle: information.title });
    } catch (error) {
      console.warn("Failed to share information:", error);
      Alert.alert("تعذرت المشاركة", "يرجى المحاولة مرة أخرى.");
    }
  };

  if (showDetail) {
    return (
      <SafeAreaView style={styles.safe}>
        <StatusBar barStyle="dark-content" />

        <ScrollView
          key={currentInfo.id}
          contentContainerStyle={{
            padding: 22,
            paddingBottom: 45,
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
              العودة ←
            </Text>
          </Pressable>

          <Text
            style={{
              color: MUTED,
              textAlign: "right",
              fontSize: 13,
            }}
          >
            زاد / {currentInfo.category}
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
            {currentInfo.title}
          </Text>

          <View
            style={{
              backgroundColor: "#FFFFFF",
              padding: 20,
              borderRadius: 20,
              marginBottom: 18,
              borderWidth: 1,
              borderColor: "#ECEBE4",
            }}
          >
            <Text
              style={{
                color: MUTED,
                fontSize: 13,
                fontWeight: "bold",
                textAlign: "right",
                marginBottom: 10,
              }}
            >
              المعلومة الإسلامية
            </Text>

            <Text
              style={{
                color: GREEN,
                fontSize: 18,
                fontWeight: "bold",
                textAlign: "right",
                lineHeight: 31,
              }}
            >
              {currentInfo.mainText}
            </Text>
          </View>

          <View
            style={{
              backgroundColor: GREEN,
              padding: 21,
              borderRadius: 20,
              marginBottom: 22,
            }}
          >
            <Text
              style={{
                color: GOLD,
                fontSize: 14,
                fontWeight: "bold",
                textAlign: "right",
                marginBottom: 11,
              }}
            >
              الدليل الشرعي · {currentInfo.evidenceTitle}
            </Text>
            <Text
              style={{
                color: "#FFFFFF",
                fontSize: 18,
                fontWeight: "600",
                textAlign: "right",
                lineHeight: 34,
              }}
            >
              {currentInfo.evidence}
            </Text>
          </View>

          <Text
            style={{
              color: GREEN,
              fontSize: 20,
              fontWeight: "bold",
              textAlign: "right",
              marginBottom: 9,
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
              marginBottom: 20,
            }}
          >
            {currentInfo.explanation}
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
              📚 المصدر والتحقق
            </Text>

            <Text
              style={{
                color: "#40554A",
                fontSize: 14,
                textAlign: "right",
                lineHeight: 27,
              }}
            >
              {currentInfo.source}
            </Text>
          </View>

          <View
            style={{
              flexDirection: "row-reverse",
              gap: 11,
              marginBottom: 26,
            }}
          >
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={
                currentInfoSaved ? "إزالة من المحفوظات" : "حفظ المعلومة"
              }
              disabled={!storageReady}
              onPress={() => toggleSaved(currentInfo.id)}
              style={{
                flex: 1,
                backgroundColor: currentInfoSaved ? "#E9EEE5" : GOLD,
                paddingVertical: 14,
                borderRadius: 14,
                alignItems: "center",
                opacity: storageReady ? 1 : 0.6,
              }}
            >
              <Text style={{ color: GREEN, fontWeight: "bold" }}>
                {currentInfoSaved ? "♥ محفوظة" : "♡ حفظ المعلومة"}
              </Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="مشاركة المعلومة"
              onPress={() => shareInformation(currentInfo)}
              style={{
                flex: 1,
                backgroundColor: GREEN,
                paddingVertical: 14,
                borderRadius: 14,
                alignItems: "center",
              }}
            >
              <Text style={{ color: "#FFFFFF", fontWeight: "bold" }}>
                مشاركة المعلومة ↗
              </Text>
            </Pressable>
          </View>

          {relatedInfo ? (
            <View style={{ marginBottom: 23 }}>
              <Text
                style={{
                  color: GREEN,
                  fontSize: 19,
                  fontWeight: "bold",
                  textAlign: "right",
                  marginBottom: 12,
                }}
              >
                هل تعلم أيضاً؟
              </Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`اكتشف معلومة مرتبطة: ${relatedInfo.title}`}
                onPress={() => setCurrentInfoId(relatedInfo.id)}
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: 18,
                  padding: 17,
                  borderWidth: 1,
                  borderColor: "#E6D7A6",
                }}
              >
                <Text
                  style={{
                    color: MUTED,
                    fontSize: 12,
                    textAlign: "right",
                    marginBottom: 6,
                  }}
                >
                  {relatedInfo.category}
                </Text>
                <Text
                  style={{
                    color: GREEN,
                    fontSize: 17,
                    fontWeight: "bold",
                    textAlign: "right",
                  }}
                >
                  {relatedInfo.title}  ←
                </Text>
                <Text
                  style={{
                    color: MUTED,
                    fontSize: 13,
                    lineHeight: 23,
                    textAlign: "right",
                    marginTop: 7,
                  }}
                >
                  {relatedInfo.summary}
                </Text>
              </Pressable>
            </View>
          ) : null}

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
      <StatusBar barStyle="dark-content" />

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

              {savedIds.length > 0 ? (
                <View style={{ gap: 13, marginTop: 20 }}>
                  {savedIds.map((savedId) => {
                    const savedInfo = informationById[savedId];
                    if (!savedInfo) return null;

                    return (
                      <View
                        key={savedInfo.id}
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
                            color: MUTED,
                            fontSize: 12,
                            textAlign: "right",
                            marginBottom: 7,
                          }}
                        >
                          {savedInfo.category}
                        </Text>
                        <Text
                          style={{
                            color: GREEN,
                            fontSize: 19,
                            fontWeight: "bold",
                            textAlign: "right",
                          }}
                        >
                          {savedInfo.title}
                        </Text>
                        <Text
                          style={{
                            color: MUTED,
                            textAlign: "right",
                            marginTop: 10,
                            lineHeight: 25,
                          }}
                        >
                          {savedInfo.summary}
                        </Text>

                        <View
                          style={{
                            flexDirection: "row-reverse",
                            justifyContent: "space-between",
                            marginTop: 18,
                          }}
                        >
                          <Pressable
                            onPress={() => {
                              setCurrentInfoId(savedInfo.id);
                              setShowDetail(true);
                            }}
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
                                `هل تريد إزالة «${savedInfo.title}» من المحفوظات؟`,
                                [
                                  { text: "إلغاء", style: "cancel" },
                                  {
                                    text: "حذف",
                                    style: "destructive",
                                    onPress: () => toggleSaved(savedInfo.id),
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
                            <Text
                              style={{ color: "#B33A32", fontWeight: "bold" }}
                            >
                              إزالة ♥
                            </Text>
                          </Pressable>
                        </View>
                      </View>
                    );
                  })}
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
                onPress={() => {
                  setCurrentInfoId("pillars");
                  setShowDetail(true);
                }}
              >
                <Text style={styles.discoverText}>اكتشف المعلومة ←</Text>
              </Pressable>

              <Pressable
                style={styles.saveButton}
                disabled={!storageReady}
                accessibilityRole="button"
                accessibilityLabel={
                  savedIds.includes("pillars")
                    ? "إزالة معلومة اليوم من المحفوظات"
                    : "حفظ معلومة اليوم"
                }
                onPress={() => toggleSaved("pillars")}
              >
                <Text style={styles.saveText}>
                  {savedIds.includes("pillars") ? "♥" : "♡"}
                </Text>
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
