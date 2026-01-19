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
}


/**
 * This interface trys to stay lean and not require a lot of methods for the 
 * framework oblivious impelementations (i.e. defaultClientAppDiscovery.html).
 * 
 * However in most cases this will really be a I_ViewWithWindow.
 */
export interface I_View {
  get viewId(): string;
}

/**
 * The more general stuff you might want to do with a view and the window.alert stuff.
 * Also see the i_dialogs.mts interfaces for modal dialog style interactions.
 * 
 */
export interface I_ViewWithWindow extends I_View {
  get window(): I_Window;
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

/**
 * This is a interface for interacting with the window.registry included in;
 * <a href="https://github.com/adligo/mvpa.ts.adligo.org/src/windowRegistry.mts" >windowRegistry.mts</a>.
 * It wraps the DOM Window instance for test stubbing.
 */
export interface I_WindowRegistry {
  bindToRegistry(name: string, value: any,writable: boolean,enumerable: boolean, configurable: boolean );
}

/**
 *  This is a interface for interacting with the window.registry included in;
  * <a href="https://github.com/adligo/mvpa.ts.adligo.org/src/windowRegistry.mts" >windowRegistry.mts</a>.
 * This will provide / wrap the I_Window and other common static stuff for 
 * testing of view stuff, with out actuall calling / requiring the browser code.
 */
export interface I_WindowRegistryCtx {
  get window(): I_WindowRegistry;
}