import type { ComponentType, ReactElement } from 'react';

/**
 * Wraps a story the way a Storybook decorator does: the story arrives as a component. A leading
 * parameter the function does not use keeps its underscore.
 */
export const frameStory = (_index: number, Story: ComponentType): ReactElement => {
    const Frame = ({ children }: { children: ReactElement }): ReactElement => (
        <div className="frame">{children}</div>
    );

    return (
        <Frame>
            <Story />
        </Frame>
    );
};
