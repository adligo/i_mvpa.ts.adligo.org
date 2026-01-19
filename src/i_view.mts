/**
 * Copyright 2026 Adligo Inc / Scott Morgan
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * 
 * This module contains the common user interfaces 
 */

/**
 * This will eventually wrap the DOM Window instance for test stubbing
 */
export interface I_Window {
  alert(message: string);
  bindToRegistry(name: string, value: any,writable: boolean,enumerable: boolean, configurable: boolean );
}


export interface I_View {
  get viewId(): string;
}


/**
 * This will provide / wrap the I_Window and other common static stuff for 
 * testing of view stuff, with out actuall calling / requiring the browser code.
 */
export interface I_ViewCtx {
  get window(): I_Window;
}

export interface I_ViewEvent {
  /**
   * This is the JavaScript event from the DOM
   */
  get event(): any;
  /**
   * A optional name for the type of the event, which allows
   * fast case statements for presenters that handle multiple types of events
   */
  get name(): string;
  /**
   * The view / user interface that can be used by the presenter
   * to manipulate the view with out knowing about the actual browser environment
   * which allows seperation of concerns for testing.
   */
  get view(): I_View;
  /**
   * A convience to the view's id from the view method.
   */
  get viewId(): string;
}

/**
 * This is mostly a marker interface so you can identify some things as panels
 * and other things as components.  Panels are slightly larger sections of the view.
 */
export interface I_Panel extends I_View {
}

/**
 * This is mostly a marker interface so you can identify some things as panels
 * and other things as components.  Panels are slightly larger sections of the view.
 */
export interface I_Component extends I_View {
}