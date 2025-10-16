
import React from 'react';
import { Text, StyleSheet, Linking } from 'react-native';
import { colors, typography } from '../../theme/colors';

interface MarkdownTextProps {
  children: string;
  style?: any;
}

export const MarkdownText: React.FC<MarkdownTextProps> = ({ children, style }) => {
  const parseMarkdown = (text: string): React.ReactNode[] => {
    if (!text) return [<Text key="empty" style={[styles.normal, style]}>{text}</Text>];

    const parts: React.ReactNode[] = [];
    let keyCounter = 0;

    const markdownRegex = /(\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`|\[([^\]]+)\]\(([^)]+)\))/g;

    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = markdownRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        const beforeText = text.substring(lastIndex, match.index);
        if (beforeText) {
          parts.push(
            <Text key={`text-${keyCounter++}`} style={[styles.normal, style]}>
              {beforeText}
            </Text>
          );
        }
      }

      if (match[2]) {
        parts.push(
          <Text key={`bold-${keyCounter++}`} style={[styles.bold, style]}>
            {match[2]}
          </Text>
        );
      }
      else if (match[3]) {
        parts.push(
          <Text key={`italic-${keyCounter++}`} style={[styles.italic, style]}>
            {match[3]}
          </Text>
        );
      }
      else if (match[4]) {
        parts.push(
          <Text key={`code-${keyCounter++}`} style={[styles.code, style]}>
            {match[4]}
          </Text>
        );
      }
      else if (match[5] && match[6]) {
        const url = match[6];
        const handleLinkPress = async () => {
          try {
            let formattedUrl = url;
            
            // Ensure URL has proper protocol
            if (!url.startsWith('http://') && !url.startsWith('https://')) {
              formattedUrl = `https://${url}`;
            }
            
            console.log('Attempting to open URL:', formattedUrl);
            
            // Check if URL can be opened
            const canOpen = await Linking.canOpenURL(formattedUrl);
            console.log('Can open URL:', canOpen);
            
            if (canOpen) {
              await Linking.openURL(formattedUrl);
              console.log('Successfully opened URL:', formattedUrl);
            } else {
              console.warn('Cannot open URL - no app can handle this URL:', formattedUrl);
              // Fallback: try to open with system browser
              try {
                await Linking.openURL(formattedUrl);
              } catch (fallbackError) {
                console.error('Fallback failed:', fallbackError);
              }
            }
          } catch (error) {
            console.error('Error opening link:', error);
            // You could show an alert to the user here
          }
        };

        parts.push(
          <Text
            key={`link-${keyCounter++}`}
            style={[styles.link, style]}
            onPress={handleLinkPress}
          >
            {match[5]} 🔗
          </Text>
        );
      }

      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < text.length) {
      const remainingText = text.substring(lastIndex);
      if (remainingText) {
        parts.push(
          <Text key={`text-${keyCounter++}`} style={[styles.normal, style]}>
            {remainingText}
          </Text>
        );
      }
    }

    return parts;
  };

  return <Text style={[styles.container, style]}>{parseMarkdown(children)}</Text>;
};

const styles = StyleSheet.create({
  container: {
    flexWrap: 'wrap',
  },
  normal: {
    fontFamily: typography.fontRegular,
    fontSize: 16,
    lineHeight: 22,
    color: colors.textPrimary,
  },
  bold: {
    fontFamily: typography.fontBold,
    fontSize: 16,
    lineHeight: 22,
    color: colors.textPrimary,
    fontWeight: 'bold',
  },
  italic: {
    fontFamily: typography.fontRegular,
    fontSize: 16,
    lineHeight: 22,
    color: colors.textPrimary,
    fontStyle: 'italic',
  },
  code: {
    fontFamily: 'monospace',
    fontSize: 14,
    lineHeight: 20,
    backgroundColor: colors.border,
    color: colors.textPrimary,
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
  },
  link: {
    fontFamily: typography.fontRegular,
    fontSize: 16,
    lineHeight: 22,
    color: colors.primary,
    textDecorationLine: 'underline',
  },
});

export default MarkdownText;
