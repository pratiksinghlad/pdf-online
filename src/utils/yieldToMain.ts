interface YieldScheduler {
    yield?: () => Promise<void>;
}

/** Lets the browser paint and handle input before the next file is inspected. */
export async function yieldToMain(): Promise<void> {
    const host = globalThis as { scheduler?: YieldScheduler };
    const yieldNow = host.scheduler?.yield;
    if (yieldNow) {
        await yieldNow.call(host.scheduler);
        return;
    }
    await new Promise<void>((resolve) => {
        setTimeout(resolve, 0);
    });
}
