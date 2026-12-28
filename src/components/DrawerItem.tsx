// ドロワーのUI

import { Drawer } from "@base-ui/react";
import styles from '@/app/index.module.css';

export default function DrawerItem({ title, direction, isEdit = false, onCancel, onSave, children }) {

  const drawerTriggerClass = isEdit ? "" : "flex items-center gap-1.5 h-10 pr-3.5 pl-3 rounded-[20px] bg-fill text-[13px] font-semibold text-ink no-underline";

  return (
    <>
      <Drawer.Root swipeDirection={direction}>
        <Drawer.Trigger className={`${drawerTriggerClass}`}>{isEdit ? "編集" : "投稿する"}</Drawer.Trigger>
        <Drawer.Portal>
          <Drawer.Backdrop className={styles.Backdrop} />
          <Drawer.Viewport className={styles.Viewport}>
            <Drawer.Popup className={styles.Popup}>
              <Drawer.Content className={styles.Content}>
                <div aria-hidden="true" className={styles.Handle} />
                <div className={styles.Header}>
                  <Drawer.Close className={styles.CancelButton} onClick={() => onCancel()}>キャンセル</Drawer.Close>
                  <Drawer.Title className={styles.Title}>{title}</Drawer.Title>
                  <Drawer.Close className={styles.SaveButton} onClick={() => onSave()}>{isEdit ? "保存" : "投稿"}</Drawer.Close>
                </div>
                <div className={styles.Body}>{children}</div>
              </Drawer.Content>
            </Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    </>
  )
}
