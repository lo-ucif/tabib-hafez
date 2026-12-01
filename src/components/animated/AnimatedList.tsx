import React, { useCallback } from 'react';
import {
  FlatList,
  type FlatListProps,
  type ListRenderItemInfo,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import { MAX_STAGGER_ITEMS } from '@/animations/constants';
import {
  LIST_LAYOUT_TRANSITION,
  getEnteringPreset,
  getStaggerDelay,
} from '@/animations/presets';

export interface AnimatedListProps<T> extends Omit<FlatListProps<T>, 'renderItem'> {
  renderItem: (info: ListRenderItemInfo<T>) => React.ReactElement | null;
  itemContainerStyle?: StyleProp<ViewStyle>;
}

export function AnimatedList<T>({
  renderItem,
  itemContainerStyle,
  ...rest
}: AnimatedListProps<T>) {
  const reducedMotion = useReducedMotion();

  const renderAnimatedItem = useCallback(
    (info: ListRenderItemInfo<T>) => {
      const shouldStagger = !reducedMotion && info.index < MAX_STAGGER_ITEMS;
      const entering = shouldStagger
        ? getEnteringPreset('up', getStaggerDelay(info.index), false)
        : undefined;

      return (
        <Animated.View
          entering={entering}
          layout={reducedMotion ? undefined : LIST_LAYOUT_TRANSITION}
          style={itemContainerStyle}>
          {renderItem(info)}
        </Animated.View>
      );
    },
    [itemContainerStyle, reducedMotion, renderItem],
  );

  return <FlatList {...rest} renderItem={renderAnimatedItem} />;
}
