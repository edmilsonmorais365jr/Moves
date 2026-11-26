
import { ListMove } from "@/services/move";
import { useLocalSearchParams, router } from "expo-router";
import { ScrollView, Image, StyleSheet, Text, View, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const Info = () => {
    const { index } = useLocalSearchParams<{ index: string }>();

    const movie = ListMove.find(
        (item) => String(item.id) === String(index)
    );

    if (!movie) {
        return (
            <View style={style.notFound}>
                <Ionicons name="film-outline" size={60} color="#fff" />
                <Text style={style.notFoundText}>
                    Filme não encontrado!
                </Text>

                <Pressable onPress={() => router.back()}>
                    <Text style={style.backText}>Voltar</Text>
                </Pressable>
            </View>
        );
    }

    return (
        <ScrollView
            style={style.container}
            showsVerticalScrollIndicator={false}
        >
            {/* Imagem de destaque */}
            <View style={style.bannerContainer}>
                <Image
                    style={style.img}
                    source={movie.capa}
                />

                <View style={style.overlay} />

                {/* Botão voltar */}
                <Pressable
                    style={style.backButton}
                    onPress={() => router.back()}
                >
                    <Ionicons name="arrow-back" size={24} color="#fff" />
                </Pressable>

                {/* Informações sobre a imagem */}
                <View style={style.bannerInfo}>
                    <Text style={style.destaque}>
                        DESTAQUE
                    </Text>

                    <Text style={style.titulo}>
                        {movie.titulo}
                    </Text>

                    <Text style={style.subtitulo}>
                        Filme • HD • Legendas disponíveis
                    </Text>
                </View>
            </View>

            {/* Conteúdo */}
            <View style={style.content}>

                <View style={style.infoRow}>
                    <Text style={style.info}>2026</Text>
                    <Text style={style.info}>•</Text>
                    <Text style={style.info}>Filme</Text>
                    <Text style={style.info}>•</Text>
                    <Text style={style.quality}>HD</Text>
                </View>

                <Text style={style.sectionTitle}>
                    Sobre o filme
                </Text>

                <Text style={style.paragrafo}>
                    Descubra uma história incrível, cheia de emoção,
                    aventura e momentos inesquecíveis. Prepare-se para
                    uma experiência cinematográfica especial.
                </Text>

                {/* Botão assistir */}
                <Pressable
                    style={style.playButton}
                    onPress={() => {
                        // Adiciona aqui a navegação para o player
                    }}
                >
                    <Ionicons name="play" size={22} color="#091227" />

                    <Text style={style.playText}>
                        Assistir agora
                    </Text>
                </Pressable>

                {/* Botão de favoritos */}
                <Pressable style={style.favoriteButton}>
                    <Ionicons
                        name="bookmark-outline"
                        size={22}
                        color="#fff"
                    />
                    <Text style={style.favoriteText}>
                        Adicionar à minha lista
                    </Text>
                </Pressable>

            </View>
        </ScrollView>
    );
};

const style = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#091227",
    },

    bannerContainer: {
        height: 480,
        position: "relative",
    },

    img: {
        width: "100%",
        height: "100%",
        resizeMode: "cover",
    },

    overlay: {
        ...StyleSheet.absoluteFill,
        backgroundColor: "rgba(5, 12, 30, 0.55)",
    },

    backButton: {
        position: "absolute",
        top: 55,
        left: 20,
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: "rgba(0,0,0,0.5)",
        alignItems: "center",
        justifyContent: "center",
    },

    bannerInfo: {
        position: "absolute",
        bottom: 30,
        left: 24,
        right: 24,
    },

    destaque: {
        color: "#f3fead",
        fontSize: 12,
        fontWeight: "800",
        letterSpacing: 2,
        marginBottom: 12,
    },

    titulo: {
        fontSize: 32,
        fontWeight: "800",
        color: "#fff",
        marginBottom: 12,
    },

    subtitulo: {
        color: "#d1d5db",
        fontSize: 13,
    },

    content: {
        padding: 24,
    },

    infoRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        marginBottom: 30,
    },

    info: {
        color: "#aab2c5",
        fontSize: 13,
    },

    quality: {
        color: "#f3fead",
        borderWidth: 1,
        borderColor: "#f3fead",
        paddingHorizontal: 7,
        paddingVertical: 3,
        borderRadius: 4,
        fontSize: 11,
        fontWeight: "700",
    },

    sectionTitle: {
        fontSize: 20,
        fontWeight: "800",
        color: "#fff",
        marginBottom: 12,
    },

    paragrafo: {
        color: "#aab2c5",
        fontSize: 15,
        lineHeight: 25,
        marginBottom: 30,
    },

    playButton: {
        height: 55,
        backgroundColor: "#f3fead",
        borderRadius: 12,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        marginBottom: 15,
    },

    playText: {
        color: "#091227",
        fontSize: 16,
        fontWeight: "800",
    },

    favoriteButton: {
        height: 55,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#39445c",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
    },

    favoriteText: {
        color: "#fff",
        fontSize: 14,
        fontWeight: "600",
    },

    notFound: {
        flex: 1,
        backgroundColor: "#091227",
        justifyContent: "center",
        alignItems: "center",
        gap: 20,
    },

    notFoundText: {
        color: "#fff",
        fontSize: 20,
        fontWeight: "700",
    },

    backText: {
        color: "#f3fead",
        fontSize: 16,
    },
});

export default Info;
