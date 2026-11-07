import {createTheme} from "@mui/material"

export const brand = {
    ink: "#14212E",
    taxiwayYellow: "#F5C400",
}

const bodyFont = '"Barlow", "Helvetica Neue", Arial, sans-serif'
const displayFont = '"Barlow Condensed", "Barlow", "Arial Narrow", sans-serif'

export const theme = createTheme({
    colorSchemes: {
        light: {
            palette: {
                primary: {main: "#1D4E89"},
                secondary: {main: "#00796B"},
                error: {main: "#C62828"},
                warning: {main: "#D9730D"},
                info: {main: "#0277BD"},
                success: {main: "#2E7D32"},
                background: {default: "#EEF1F3", paper: "#FFFFFF"},
                text: {primary: brand.ink, secondary: "#4A5866"},
                divider: "#D3DAE0",
            },
        },
        dark: {
            palette: {
                primary: {main: "#7FB2EE"},
                secondary: {main: "#4DB6AC"},
                error: {main: "#EF6B6B"},
                warning: {main: "#F0A04B"},
                info: {main: "#5CB8E8"},
                success: {main: "#66BB6A"},
                background: {default: "#0F1720", paper: "#16212C"},
                text: {primary: "#E6EBF0", secondary: "#9AA8B6"},
                divider: "#2A3846",
            },
        },
    },
    typography: {
        fontFamily: bodyFont,
        h4: {fontFamily: displayFont, fontWeight: 600},
        h5: {fontFamily: displayFont, fontWeight: 600, fontSize: "1.75rem", letterSpacing: "0.01em"},
        h6: {fontFamily: displayFont, fontWeight: 600, fontSize: "1.4rem", letterSpacing: "0.01em"},
        subtitle1: {fontFamily: displayFont, fontWeight: 600, fontSize: "1.2rem", lineHeight: 1.3},
        button: {textTransform: "none", fontWeight: 600, letterSpacing: "0.01em"},
    },
    shape: {borderRadius: 6},
    components: {
        MuiCssBaseline: {
            styleOverrides: {
                body: {fontVariantNumeric: "tabular-nums"},
            },
        },
        MuiCard: {
            defaultProps: {variant: "outlined"},
            styleOverrides: {root: {borderRadius: 8}},
        },
        MuiButton: {
            defaultProps: {disableElevation: true},
        },
        MuiChip: {
            styleOverrides: {
                root: {borderRadius: 4, fontWeight: 600},
            },
        },
        MuiTableCell: {
            styleOverrides: {
                head: ({theme}) => ({
                    fontWeight: 600,
                    color: theme.palette.text.secondary,
                    borderBottomWidth: 2,
                }),
            },
        },
        MuiDialogTitle: {
            styleOverrides: {
                root: {fontFamily: displayFont, fontWeight: 600, fontSize: "1.4rem"},
            },
        },
    },
})
